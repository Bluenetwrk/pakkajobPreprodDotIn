import React, { useEffect, useState } from 'react'
import Styles from "../Job-Portal/NaveBar/nav.module.css"
import { Link, useNavigate, NavLink, useSearchParams, useLocation } from "react-router-dom";
import {jobTags} from "./Tags"

function SidebarNav(props) {
  let navigate = useNavigate()

  const [value , setValue] = useState("")
    // console.log(value)

  function update(key){
    setValue(key)
    // console.log(key)
  }

  let url = window.location.href
  let currentUrl=url. substring(url. lastIndexOf('/') + 1)

    function getUrl(){
      if(currentUrl==="alljobs" || currentUrl==="My-Profile" || currentUrl==="My-Applied-Jobs" || currentUrl==="AskQuestion"
        || currentUrl==="" || currentUrl==="PostJobs" || currentUrl==="Search-Candidate" || currentUrl==="MyProfile" ||
        currentUrl==="PostBlogs" || currentUrl==="postedjobs" || currentUrl==="Search-Candidate-Home" || currentUrl==="EmployeeLogin"
        || currentUrl==="JobSeekerLogin"
      ){
        setValue(currentUrl)
      }
  }
  
  useEffect(()=>{
    getUrl()
  },[url])

  function Linkedin(e){
    window.open("https://www.linkedin.com/company/104886917/admin/dashboard/", '_blank');  
  }
  const [empHome, setEmpHome] = useState(false);
  const location = useLocation();
  // const[pathName,setPathName]=useState(location.pathname)
  // console.log("pathnameee",pathName)
  useEffect(() => {
    // console.log("Current Path:", location.pathname); 

    if (location.pathname === "/Search-Candidate") {
      setEmpHome(true); 
    } else {
      setEmpHome(false); 
    }

    const inputField = document.querySelector(`.${Styles.blogInputboxsearch}`);
    if (inputField) {
      inputField.value = ""; 
    //   if(empHome){
    //     // props.searchs("")
    //     setQuery("")   
    //   }
    //  else if(location.pathname==="/Blogs"){
    //     props.searchBlog("")     
    //     setQuery("")   
    //   }
    //   else if(location.pathname==="/AllCareerJobs"){
    //     props.searchcarrer("")    
    //     setQuery("")    
    //    }
    //    else if(location.pathname==="/alljobs"){
    //     props.jobSeekersearch("")
    //     setQuery("")   
    //    }
    //    else if(location.pathname==="/Search-Candidate-Home"){
    //     props. empSearchNoLogin("") 
    //     setQuery("")         
    //    }
    //    else{
    //     props.search("")  
    //     setQuery("")  
    //    }
    }
  }, [location.pathname]); 

//   const [query, setQuery] = useState("");
//   const [suggestions, setSuggestions] = useState([]);

//   const handleInputChange = (event) => {
//     if(empHome)
//       props.searchs(event)
//    else if(location.pathname==="/Blogs"){
//         props.searchBlog(event)        
//     }
//    else if(location.pathname==="/AllCareerJobs"){
//     props.searchcarrer(event)        
//    }
//    else if(location.pathname==="/alljobs"){
//     props.jobSeekersearch(event)
//    }
//    else if(location.pathname==="/Search-Candidate-Home"){
//     props. empSearchNoLogin(event)       
//    }
//    else{
//     props.search(event)   
//    }

//     const values = event.target.value;
//     setQuery(values)  
//     if (values) {
//       const filteredTags = jobTags.filter((tag) =>
//        tag.value.toLowerCase().includes(values.toLowerCase())
//      );
//      setSuggestions(filteredTags);
//     } else {
//      setSuggestions([]);
//     }
//   };

//    const handleSuggestionClick = (tag) => {
   
//    if(empHome)
//     props.searchEmpTags(tag)
//   else if(location.pathname==="/Blogs"){
//       props.BlogSearchTags(tag)       
//   }
//  else if(location.pathname==="/AllCareerJobs"){
//   props.carrerSearchTags(tag)        
//  }
//  else if(location.pathname==="/alljobs"){
//   props.jobseekerSearchTags(tag)
//  }
//  else if(location.pathname==="/Search-Candidate-Home"){
//   props.searchBlurTags(tag)     
//  }
//  else{
//   props.searchByTags(tag)
//  }

//    setQuery(tag);
//    setSuggestions([]); 
//  };
let EmployeeAuth = localStorage.getItem("EmpLog")
let StudentAuth = localStorage.getItem("StudLog")
let CSCAuth = localStorage.getItem("CSCLog")

  return (
  <>
  
      <div  ref ={props.refrence}  >
      {/* <p style={{marginLeft:"80%"}} onClick={()=>{props.setShowSideNaveProps((prev)=>!prev)}}> &#10005;</p> */}
      <div style={{ marginTop:"-15px"}}>
         <div style={{display:"flex",marginTop:"10px",marginRight:"6px"}} >
            {/* <input className={Styles.blogInputboxsearch}  type="text" value={query} placeholder='Search for a Job / Skills / Location / Experiance' onChange={handleInputChange} /> */}
            <input className={Styles.blogInputboxsearch}  type="text" placeholder='Search for a Job / Skills / Location / Experiance' onChange={(e) => { 
                                                                                                                                 if(empHome)
                                                                                                                                    props.searchs(e)
                                                                                                                                 else if(location.pathname==="/Blogs"){
                                                                                                                                      props.searchBlog(e)
                                                                                                                                      console.log("blogs entered")          
                                                                                                                                  }
                                                                                                                                 else if(location.pathname==="/AllCareerJobs"){
                                                                                                                                  props.searchcarrer(e)
                                                                                                                                  console.log("carrer entered")          
                                                                                                                                 }
                                                                                                                                 else if(location.pathname==="/alljobs"){
                                                                                                                                  props.jobSeekersearch(e)
                                                                                                                                  console.log("jobseeker home entered") 
                                                                                                                                 }
                                                                                                                                 else if(location.pathname==="/Search-Candidate-Home"){
                                                                                                                                  props. empSearchNoLogin(e)
                                                                                                                                  console.log("emp entered",e.target.value)          
                                                                                                                                 }
                                                                                                                                 else{
                                                                                                                                  props.search(e)
                                                                                                                                  console.log("else entered")   
                                                                                                                                 }
                                                                                                                          
                                                                                                                                }} />
            <i style={{marginLeft:"0px",fontSize:"20px",marginTop:"7px"}} class="fa fa-search" onClick={() => { props.searchIcon(props.searchKey);props.ChangeSideNaveBar();props.setSearchClick(false)}}></i>
          </div>
          {/* {suggestions.length > 0 && (
        <div
          style={{
            border: "1px solid #ccc",
            maxHeight: "150px",
            overflowY: "auto",
            position: "absolute",
            width: "81%",
            background: "white",
            zIndex: 1000,
            marginTop: "2px",
            borderRadius: "4px",
            left:"10px"
          }}
        >
          {suggestions.map((tag, index) => (
            <div
              key={index}
              onClick={() => handleSuggestionClick(tag.value)}
              style={{
                padding: "8px",
                cursor: "pointer",
                borderBottom: "1px solid #eee",
                color:"black"
              }}
              onMouseEnter={(e) => (e.target.style.background = "#f0f0f0")}
              onMouseLeave={(e) => (e.target.style.background = "white")}
            >
              {tag.value}
            </div>
          ))}
        </div>
      )} */}

        {/* <p onClick={()=>{navigate("/")}} className={`${Styles.p} `}>Home </p> */}
        <p onClick={()=>{navigate("/Blogs"); update("Blogs")}} className={`${Styles.textBigSodeBar} ${value==="Blogs"?Styles.active:""}`}>Blogs</p>
        <p onClick={()=>{navigate("/PhotoEditor"); update("PhotoEditor")}} className={`${Styles.textBigSodeBar} ${value==="PhotoEditor"?Styles.active:""}`}>Photo Editor</p>
        {CSCAuth && <p onClick={()=>{navigate("/Type2Print"); update("Type2Print")}} className={`${Styles.textBigSodeBar} ${value==="Type2Print"?Styles.active:""}`}>Type2Print</p>}
       {!EmployeeAuth&&
       <>
        <p onClick={()=>{navigate("/AllCareerJobs"); update("AllCareerJobs")}} className={`${Styles.textBigSodeBar} ${value==="AllCareerJobs"?Styles.active:""}`}>Pakka Job Career</p>
        {/* <p onClick={()=>{navigate("/Walkin-Drives"); update("AllWalkinDrive")}} className={`${Styles.textBigSodeBar} ${value==="AllWalkinDrive"?Styles.active:""} `}>Walkin Drives</p> */}
        {StudentAuth? <p onClick={() => {
  navigate("/", {
    state: { logoutresume: false },
  });
  update("AllResumes");
}}
 className={`${Styles.textBigSodeBar} ${value==="AllResumes"?Styles.active:""} `}>Resume Builder <sup style={{border:"2px solid white",borderRadius:"25px",padding:"1px",fontFamily:"monospace"}}>Beta</sup></p>
        :<p onClick={()=>{ navigate("/Job-Seeker-Login", {
          state: { loginpage: "resume" },
        }); update("AllResumes")}} className={`${Styles.textBigSodeBar} ${value==="AllResumes"?Styles.active:""} `}>Resume Builder <sup style={{border:"2px solid white",borderRadius:"25px",padding:"1px",fontFamily:"monospace"}}>Beta</sup></p>
        }
        {/* <p onClick={()=>{navigate("/consultation-services"); update("consulltancy")}} className={`${Styles.textBigSodeBar} ${value==="consulltancy"?Styles.active:""} `}>Consultation Services </p> */}
        </>
       }
        <p onClick={()=>{navigate("/support/help"); update("AllHelps")}} className={`${Styles.textBigSodeBar} ${value==="AllHelps"?Styles.active:""} `}>Help/Support</p>
        <p onClick={()=>{navigate("/AboutUs"); update("AboutUs")}} className={`${Styles.textBigSodeBar} ${value==="AboutUs"?Styles.active:""} `}>About Us</p>
        <p onClick={()=>{navigate("/Services"); update("Services")}} className={`${Styles.textBigSodeBar} ${value==="Services"?Styles.active:""}`}>Our Services</p>
        <p onClick={()=>{navigate("/Contact"); update("Contact")}} className={`${Styles.textBigSodeBar} ${value==="Contact"?Styles.active:""}`}>Contact Us</p>
        <p onClick={()=>{navigate("/TermsAndCondition"); update("TermsAndCondition")}} className={`${Styles.textBigSodeBar} ${value==="TermsAndCondition"?Styles.active:""}`}>Terms & Conditions</p>
        <i onClick={()=>{Linkedin(); }} className={`${Styles.textBigSodeBar}  fa-brands fa-linkedin`} style={{ fontSize: "xx-large" }} ></i>
         <p  className={`${Styles.textBigSodeBar} `} style={{ marginBottom: "120px", marginTop: "0px" }}>Release Version : v3.0</p> 
        <div></div>
        {/* <div className={Styles.brands}> */}

        {/* <a> <i className='fa-brands fa-facebook-square' style={{fontSize:"xx-Large" , marginBottom:"30px", marginTop:"10px"}}></i> </a>
              <a> <i className='fa-brands fa-instagram-square' style={{fontSize:"xx-Large", marginBottom:"30px"}}></i> </a><br></br>
              <a> <i className='fa-brands fa-twitter-square' style={{fontSize:"xx-Large", marginBottom:"45px", marginTop:"10px"}}></i> </a> */}
              {/* <i className="fa-brands fa-linkedin-square" style={{fontSize:"xx-Large", marginBottom:"30px"}} onClick={Linkedin} ></i><br></br> */}
              {/* <i className={`${Styles.textBigSodeBar} fa-brands fa-linkedin`} style={{ fontSize: "xx-large", marginBottom: "30px" }}  onClick={Linkedin}></i> */}
             {/* <p style={{marginTop:"-10px", marginLeft:"15px"}}>Version 3.0</p>
        </div> */}
        </div>
      </div>
      </>
  )
}

export default SidebarNav

