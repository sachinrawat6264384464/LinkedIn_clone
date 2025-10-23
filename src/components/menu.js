import "./menu.css";

function Menu(){
  return (
    <div className='menu'>
      <ul className="nav-links">
        <li><a href="home">Home</a></li>
        <li><a href="about">My Network</a></li>
        <li><a href="job">Jobs</a></li>
        <li><a href="bs">Messaging</a></li>
        <li><a href="s">Notifications</a></li>
      </ul>
    </div>
  );
}

export default Menu
