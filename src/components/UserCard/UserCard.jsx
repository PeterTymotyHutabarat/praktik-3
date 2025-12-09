import React, { useState } from 'react';
import './UserCard.css';

const UserCard = ({ name, email, nim,kelas, avatar }) => {
  const [photo, setPhoto] = useState(avatar);

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhoto(URL.createObjectURL(file));
    }
  };

  return (
    <div className="user-card">
      <img src={photo} alt={name} className="avatar" />
      <h3 className="user-name">{name}</h3>
      <p className="user-email">{email}</p>
      <p className="user-nim">{nim}</p>
      <p className="user-kelas">{kelas}</p>

      <label htmlFor="photo-upload" className="edit-btn">
        Edit Foto
      </label>
      <input
        type="file"
        id="photo-upload"
        accept="image/*"
        onChange={handlePhotoChange}
      />
    </div>
  );
};

export default UserCard;
