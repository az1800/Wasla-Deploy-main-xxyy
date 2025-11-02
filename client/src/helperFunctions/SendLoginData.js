export async function userLoginData(email, password, type = "client") {
  //this function send user login page date to back end its sends(email,password)
  const userData = {
    email: email,
    password: password,
    userType: type,
  };

  try {
    const response = await fetch("https://wasla-deploy.onrender.com/api/auth/login", {
      //from here u can choose the url u wnat in back-end
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
      credentials: "include",
    });

    const data = await response.json(); // Parse response

    if (response.ok) {
      return data.data;
    } else if (response.status === 400) {
      return "400";
    } else {
      return "404";
    }
  } catch (error) {
    console.error("Network error:", error);
  }
}

export async function userRegisterData(
  email,
  password,
  name,
  number,
  type = "client"
) {
  const firmData = {
    email: email,
    password: password,
    type: type,
    number: number,
    userName: name,
  };

  try {
    const response = await fetch("https://wasla-deploy.onrender.com/api/auth/signup", {
      //from here u can choose the url u wnat in back-end
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(firmData),
      credentials: "include",
    });

    const data = await response.json(); // Parse response

    if (response.ok) {
      return "200";
    } else {
      return false;
    }
  } catch (error) {
    console.error("Network error:", error);
  }
}
// export async function firmRegisterData(
//   email,
//   password,
//   cr,
//   firmAddress,
//   Cd,
//   name,
//   type = "firm"
// ) {
//   const firmData = {
//     email: email,
//     password: password,
//     type: type,
//     commercialRegister: cr,
//     address: firmAddress,
//     firmName: name,
//     certificationDetails: Cd,
//   };

//   try {
//     const response = await fetch("https://wasla-deploy.onrender.com/api/auth/signup", {
//       //from here u can choose the url u wnat in back-end
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(cr),
//       credentials: "include",
//     });

//     const data = await response.json(); // Parse response

//     if (response.ok) {
//       return "200";
//     } else {
//       return false;
//     }
//   } catch (error) {
//     console.error("Network error:", error);
//   }
// }
export const firmRegisterData = async (firmData) => {
  try {
    const response = await fetch("https://wasla-deploy.onrender.com/api/auth/signup", {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        type: "firm",
        firmName: firmData.firmName,
        commercialRegister: firmData.commercialRegister,
        certificationDetails: firmData.certificationDetails,
        address: firmData.address,
        email: firmData.email,
        password: firmData.password  // ← This was missing!
      }),
      credentials: "include"
    });
    const data = await response.json();
    if (response.status === 200) {
      return "200";
    } else {
      throw new Error(data.message || "Registration failed");
    }
  } catch (error) {
    console.error("Registration error:", error);
    throw error;
  }
};

export async function firmLoginData(email, password, type = "firm") {
  const userData = {
    email: email,
    password: password,
    userType: type,
  };

  try {
    const response = await fetch("https://wasla-deploy.onrender.com/api/auth/login", {
      //from here u can choose the url u wnat in back-end
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
      credentials: "include",
    });

    const data = await response.json(); // Parse response

    if (response.ok) {
      return data.data;
    } else if (response.status === 400) {
      return "400";
    } else {
      return "404";
    }
  } catch (error) {
    console.error("Network error:", error);
  }
}

export async function adminLoginData(email, password, type = "admin") {
  const userData = {
    email: email,
    password: password,
    userType: type,
  };

  try {
    const response = await fetch("https://wasla-deploy.onrender.com/api/auth/login", {
      //from here u can choose the url u wnat in back-end
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
      credentials: "include",
    });

    const data = await response.json(); // Parse response

    if (response.ok) {
      return "200";
    } else if (response.status === 400) {
      return "400";
    } else {
      return "404";
    }
  } catch (error) {
    console.error("Network error:", error);
  }
}

