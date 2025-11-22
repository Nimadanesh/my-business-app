"use client";

import UserInfo from "./UserInfo";
import UserProfileHeader from "./UserProfileHeader";

const UserProfile = () => {
  return (
    <div className="w-full">
      <UserProfileHeader />
      <div className="w-full flex flex-col justify-center align-middle items-center mt-10 mb-8 px-10 gap-8">
        <UserInfo isProfile={true} />
      </div>
    </div>
  );
};

export default UserProfile;
