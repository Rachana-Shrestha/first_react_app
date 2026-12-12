 //we assemble all /components hereeee
 //we have the componentes but need to use or diaplay inside App
 //define the constants outside return 
 import Navbar from './components/Navbar.jsx';
 import Profile from './components/Profile.jsx';
 import Skills from './components/Skills.jsx';
 import Footer from './components/Footer.jsx';


 import './App.css';
 function App()
 {
   const skills = ["HTML5", "CSS3", "JavaScript", "React.js", "Bootstrap" ];
   return (
     <> 
     <Navbar title="My Personal Profile Page"/>
     <Profile 
     Name="XYZ"
     Role="FrontEnd Developer"
     Bio="Hey, I'm XYZ, a 23-year-old frontend developer passionate about creating beautiful, user-friendly websites. Outside coding, I enjoy photography, indie music, café hopping, and collecting books. Always curious, always creating!" 
     isavailable={true}
     onContact={thishandlescontact}/>
     <Skills skilllist={skills}/>
     <Footer owner="© 2026 Ivy Built with React"/>
    
     </>
   )
  }
 

 function thishandlescontact()
 {
   alert("thisisivy@example.com");
 }
export default App;