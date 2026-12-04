import api from "./commonAPI";

// Registration
export async function handleRegister(name, email, password) {
  if (password.length < 8 || !/\d/.test(password) || !/[a-z]/i.test(password)) {
    throw new Error("Password does not meet the requirements");
  }
  const response = await api.get("/users", {
    params: { email: email.trim().toLowerCase() },
  });

  if (response.data.length > 0) {
    throw new Error("Email already registered");
  }

  const newUser = {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    password,
  };

  await api.post("/users", newUser);

  return true;
}

// Login
export async function handleLogin(email, password) {
  // Find user by email
  const response = await api.get("/users", {
    params: { email: email.trim().toLowerCase() },
  });

  const user = response.data[0];

  // Check email and password
  if (!user || user.password !== password) {
    throw new Error("Invalid email or password");
    
  }

  // Save basic user information
  const loggedInUser = {
    id: user.id,
    name: user.name,
    email: user.email,
  };

  sessionStorage.setItem("currentUser", JSON.stringify(loggedInUser));

  return loggedInUser;
}
