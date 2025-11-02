const socketIo = require("socket.io");
const Message = require("./models/message");
const Conversation = require("./models/conversation");
const mongoose = require("mongoose");

class SocketService {
  constructor() {
    this.io = null;
  }

  init(server, corsOptions = null) {
    // Use provided CORS options or default ones
    const defaultCorsOptions = {
      origin: [
        "http://localhost:3000",
        "http://localhost:5003",
        "https://wasla-deploy.vercel.app"
      ],
      methods: ["GET", "POST"],
      credentials: true,
    };

    this.io = socketIo(server, {
      cors: corsOptions || defaultCorsOptions,
      transports: ["websocket", "polling"],
      allowEIO3: true,
    });

    this.io.on("connection", (socket) => {
      console.log("New client connected:", socket.id);

      // Join conversation room
      socket.on("join_conversation", (conversationId) => {
        socket.join(conversationId);
        console.log(`User ${socket.id} joined conversation ${conversationId}`);
      });

      // Send message
      socket.on("send_message", async (messageData) => {
        try {
          // Validate message data
          if (!messageData || !messageData.senderId || !messageData.conversationId) {
            throw new Error("Missing required message data");
          }

          // Validate & normalize userType
          console.log("Original userType:", messageData.userType);
          
          const userType =
            messageData.userType.toLowerCase() === "acountingfirm" ||
            messageData.userType.toLowerCase() === "accountingfirm"
              ? "firm"
              : messageData.userType.toLowerCase();
          
          console.log("Normalized userType:", userType);

          if (!["client", "firm"].includes(userType)) {
            throw new Error(`Invalid userType: ${messageData.userType}`);
          }

          // Validate ObjectIds
          if (
            !mongoose.Types.ObjectId.isValid(messageData.senderId) ||
            !mongoose.Types.ObjectId.isValid(messageData.conversationId)
          ) {
            throw new Error("Invalid ObjectId for senderId or conversationId");
          }

          // Create new message
          const newMessage = new Message({
            conversation: messageData.conversationId,
            sender: messageData.senderId,
            userType: userType,
            text: messageData.text,
            file: messageData.file || null,
          });

          await newMessage.save();

          // Update conversation
          await Conversation.findByIdAndUpdate(messageData.conversationId, {
            lastMessage: messageData.text,
            lastMessageAt: new Date(),
            $inc: { unreadCount: 1 },
          });

          // Populate sender information before emitting
          await newMessage.populate("sender", "name email");

          // Emit to everyone in that room
          this.io
            .to(messageData.conversationId)
            .emit("receive_message", newMessage);

          console.log(`Message sent in conversation ${messageData.conversationId}`);
        } catch (error) {
          console.error("Error sending message:", error.message);
          // Emit error back to sender
          socket.emit("message_error", {
            error: error.message,
            conversationId: messageData?.conversationId,
          });
        }
      });

      // Mark messages as read
      socket.on("mark_as_read", async (conversationId) => {
        try {
          if (!mongoose.Types.ObjectId.isValid(conversationId)) {
            throw new Error("Invalid conversationId");
          }

          await Conversation.findByIdAndUpdate(conversationId, {
            unreadCount: 0,
          });

          this.io.to(conversationId).emit("messages_read", { conversationId });
          console.log(`Messages marked as read in conversation ${conversationId}`);
        } catch (error) {
          console.error("Error marking messages as read:", error.message);
        }
      });

      // Typing indicator
      socket.on("typing", (data) => {
        socket.to(data.conversationId).emit("user_typing", {
          conversationId: data.conversationId,
          userId: data.userId,
        });
      });

      socket.on("stop_typing", (data) => {
        socket.to(data.conversationId).emit("user_stop_typing", {
          conversationId: data.conversationId,
          userId: data.userId,
        });
      });

      socket.on("disconnect", () => {
        console.log("Client disconnected:", socket.id);
      });

      socket.on("error", (error) => {
        console.error("Socket error:", error);
      });
    });

    return this.io;
  }

  getIO() {
    if (!this.io) {
      throw new Error("Socket.io not initialized");
    }
    return this.io;
  }

  // Helper method to emit to specific conversation
  emitToConversation(conversationId, event, data) {
    if (this.io) {
      this.io.to(conversationId).emit(event, data);
    }
  }

  // Helper method to emit to specific socket
  emitToSocket(socketId, event, data) {
    if (this.io) {
      this.io.to(socketId).emit(event, data);
    }
  }
}

module.exports = new SocketService();
