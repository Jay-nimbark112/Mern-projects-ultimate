import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux';
import { updateUser } from './UserReducer';

export default function Update() {
  const { id } = useParams();
  const users = useSelector((state) => state.user || []);
  const existingUser = users.find((f) => f.id === Number(id));

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [uname, setName] = useState(existingUser ? existingUser.name : "");
  const [uemail, setEmail] = useState(existingUser ? existingUser.email : "");

  const handleUpdate = (event) => {
    event.preventDefault();

    dispatch(updateUser({
      id: Number(id),
      name: uname,
      email: uemail
    }));

    navigate('/');
  };

  if (!existingUser) {
    return <h2 className="text-center mt-5">User not found</h2>;
  }

  return (
    <div className="d-flex w-100 vh-100 justify-content-center align-items-center">
      <div className="w-50 border bg-secondary text-white p-5">
        <h3>Update User</h3>
        <form onSubmit={handleUpdate}>
          <div>
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Enter Name"
              value={uname}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter Email"
              value={uemail}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <br />
          <button className="btn btn-info">Update</button>
        </form>
      </div>
    </div>
  );
}