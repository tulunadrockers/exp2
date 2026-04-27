import React from 'react'; 
import './App.css'; 
// Import the Header and Footer components 
import Header from './Header'; 
import Footer from './Footer'; 
function App() { 
// Data to be passed to child components 
const title = "Welcome to React World"; 
const tagline = "Code. Create. Innovate."; 
const copyright = "\u00A9 2026 Creative Coders Ltd."; 
return ( 
<div className="App"> 
{/* Pass data to Header and Footer components using props */} 
<Header title={title} /> 
<Footer tagline={tagline} copyright={copyright} /> 
</div> 
); 
} 
export default App;
