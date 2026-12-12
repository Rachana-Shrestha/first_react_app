function Profile({ Name,Role,Bio,isavailable,onContact }) {
    return (
      <div class="profile">
        <h1 class="profile-name">
            { Name }
        </h1>
        <h3 class="profile-role">
            { Role }
        </h3 >
        <p class="profile-bio">
            { Bio }
        </p>
        <p className={ isavailable ? "profile-status available" : "profile-status busy" }>
            { isavailable ? "Available For Hire !" : "Currently Busy"} 
        </p>
        <button class ="profile-btn" onClick= { onContact } >
            Contact Me
        </button>
      </div>
    )
}

export default Profile;