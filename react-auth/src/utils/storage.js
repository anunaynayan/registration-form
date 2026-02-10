export const getUsers = () => {
  const users = localStorage.getItem("users");
  return users ? JSON.parse(users) : [];
};

export const setUsers = (users) => {
  localStorage.setItem("users", JSON.stringify(users));
};

// default user
if (!localStorage.getItem("users")) {
  setUsers([
    {
      email: "admin@test.com",
      password: "admin123",
      fname: "Admin"
    }
  ]);
}
