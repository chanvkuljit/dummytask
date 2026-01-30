import { useLocation, useNavigate } from "react-router-dom";

function Users() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state || state.length === 0) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>No User Data</h2>
        <button onClick={() => navigate("/")}>Back</button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>User Details</h2>

      <button onClick={() => navigate("/")}>Back</button>
      <br />
      <br />

      <table border="1" cellPadding="8" cellSpacing="0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Department</th>
          </tr>
        </thead>
        <tbody>
          {state.map((user, index) => (
            <tr key={index}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.age}</td>
              <td>{user.department?.replace(/\r/g, "")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Users;
