import React, { useEffect, useState } from "react";

const Profile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const u = localStorage.getItem("user");
    if (u) setUser(JSON.parse(u));
  }, []);

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-lg rounded-4 p-4">
            <h3 className="text-center mb-4">Your Profile</h3>

            {user ? (
              <>
                <div className="mb-3">
                  <strong>Name:</strong> {user.name}
                </div>
                <div className="mb-3">
                  <strong>Email:</strong> {user.email}
                </div>
              </>
            ) : (
              <p className="text-center text-muted">Not logged in</p>
            )}

            <hr />
            <h5 className="text-center mt-3">Your Reviews</h5>
            <p className="text-center text-muted">Coming soon...</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
