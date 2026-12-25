import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, NavLink, useSearchParams } from "react-router-dom";
import Styles from "./nav.module.css"
import logo from "../img/Blue.jpg"
import PakkaJobLogo from "../img/PakkaJobLogo.jpg"
import logIn from "../img/user_3177440.png"
import NavIcon from "../img/icons8-menu-50.png"
import Cancel from "../img/icons8-cross-50.png"
import HomeIcon from "../img/icons8-home-30.png"
import EmpNotification from "../img/icons8-notification-33.png"
import JobseekerNotification from "../img/icons8-notification-30.png"
import useScreenSize from '../SizeHook';
import SidebarNav from "./SidebarNav"
import BigSidebarNav from '../BigSideNav'
import loginuser from "../img/icons8-user-96.png"
import StudentUpdateProfile from '../Profile/StudentUpdateProfile';
import location from "../img/icons8-location-20.png"
import Modal from "../Login/EmpLogModal";
import StuModal from "../Login/StudLogModal";
import CSCModal from "../Login/CSModel";
import { Puff } from 'react-loader-spinner';

function Nav(props) {

  // const[empHomeClicked, setEmpHomeClicked]=useState(false)

  // const updateEmpClicked=()=>{
  //   setEmpHomeClicked((currentValue)=>!currentValue)
  // }

  const [showprofile, setShowprofile] = useState(false)
  // const [ShowSideNave, setShowSideNave] = useState(false)
  // const [searchClick, setSearchClick] = useState(false)
  const navigate = useNavigate()

  let StudentAuth = localStorage.getItem("StudLog")
  let EmployeeAuth = localStorage.getItem("EmpLog")
  let adminLogin = localStorage.getItem("AdMLog")
  let SuperAdminLogin = localStorage.getItem("SupAdMLog")
  // let CSCId = JSON.parse(localStorage.getItem("CSCId"));
  const csprofile = JSON.parse(localStorage.getItem("CSCId") || "null");


  const screenSize = useScreenSize();

  const StudlogOut = () => {
    navigate("/")
    localStorage.clear("StudLog")
  }
  const logutEmp = () => {
    navigate("/")
    localStorage.clear("EmpLog")
  }
  const AdminlogOut = () => {
    navigate("/BIAdd@Logg")
    localStorage.clear("AdMLog")
  }

  let menuRef = useRef();
  let regmenuRef = useRef();
  let imgRef = useRef();

  let SmenuRef = useRef();
  let SimgRef = useRef();
  let newReg = useRef();
  let Reg = useRef();

  const [isregCheck, setisregCheck] = useState(false);
  const [cslogin, setcslogin] = useState(false);
  const [csreg, setcsreg] = useState(false);
  const [isEmpregCheck, setisEmpregCheck] = useState(false);
  // window.addEventListener("click", (e) => {
  //   if (e.target !== newReg.current && e.target !== Reg.current) {
  //     setShowRegister(false)
  //   }
  // })
  window.addEventListener("click", (e) => {
    if (e.target !== menuRef.current && e.target !== imgRef.current) {
      setShowprofile(false)
    }
  })
  // window.addEventListener("click", (e) => {
  //   if (e.target !== regmenuRef.current && e.target !== regmenuRef.current) {
  //     setShowRegister(false)
  //   }
  // })

  // window.addEventListener("click", (e) => {
  //   if (e.target !== SmenuRef.current && e.target !== SimgRef.current) {
  //     setShowSideNave(false)
  //   }
  // })

  const navLinkStyles = ({ isActive }) => {
    return {
      color: isActive ? "rgb(40, 4, 99)" : "",
      // textDecoration: isActive ? "underline" : "",
      // position: isActive ? "absolute" : "",
      // padding: isActive ? "3px" : "",
      backgroundColor: isActive ? "white" : "",
      // textDecoration: isActive ? "underline" : "",

    }
  }
  function myprofile() {
    navigate("/My-Profile")
  }
  function mycscprofile() {
    navigate("/My-CSC-Profile")
  }
  function updateprofile() {
    navigate("/Update-Profile")
  }

  function MyJobApplied() {
    navigate("/My-Applied-Jobs")
  }

  function MyDrivesApplied() {
    navigate("/My-Applied-Drives")
  }
  function AskQuestion() {
    navigate("/AskQuestion")
  }

  function updateEmployeeProfile() {
    navigate("/UpdateProfile")
  }
  function mypostedjob() {
    navigate("/postedjobs")
  }
  function mycreatedresume() {
    navigate("/myCreatedResume")
  }
  function myposteddrive() {
    navigate("/posteddrives")
  }

  function hrDashboard() {
    navigate("/interview-screen")
  }

  function mypostedArticle() {
    navigate("/posted-Blogs")
  }
  function PostBlogs() {
    navigate("/PostBlogs")
  }

  function EmployeeProfile() {
    navigate("/MyProfile")
  }
  // ......Modal....
  const [open, setOpen] = useState(false);
  const [Stuopen, setStuopen] = useState(false);
  const [CSCopen, setCSCopen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  const handleEmpOpen = () => {
    setOpen(true);
  };
  const handleStuOpen = () => {
    setStuopen(true);
  };

  const handleStuClose = () => {
    setStuopen(false);
  };
  const handleCSCOpen = () => {
    setCSCopen(true);
  };

  const handleCSCClose = () => {
    setCSCopen(false);
  };
  const [ShowBigSideNave, setShowBigSideNave] = useState(false)

  function ChangeSideNaveBar() {
    props.chandinmargin((prev) => !prev)
    setShowBigSideNave((prev) => !prev)
  }
  function ChangeSideNaveMobile() {
    props.setShowSideNave((prev) => !prev)
  }
  const [ShowRegister, setShowRegister] = useState(false)
  useEffect(() => {
  }, [ShowRegister])
  let regRef = useRef();

  window.addEventListener("click", (e) => {
    if (e.target !== regRef.current && e.target !== regRef.current) {
      setShowRegister(false)
    }
  })

  function handleOpenAccont() {
    // console.log("abc")
    setShowRegister((prev) => !prev)
    // setisregCheck(true)
  }

  // const [showMessage, setShowMessage] = useState(false);
  const [showDriveMenu, setShowDriveMenu] = useState(false)
  let driveRef = useRef();
  let driveImgRef = useRef();
  window.addEventListener("click", (e) => {
    if (e.target !== driveRef.current && e.target !== driveImgRef.current) {
      setShowDriveMenu(false)
    }
  })

  const [value, setValue] = useState("")

  const reDirecttoDrive = () => {
    setValue("AllWalkinDrive")
    navigate("/Walkin-Drives")
  }

  const reDirecttoFraud = () => {
    // setValue("AllWalkinDrive")
    navigate("/fraud-form")
  }

  const [isOpen, setIsOpen] = useState(false);
  const handleSelect = (option) => {
    // props.setSelectedlocationOption(option);
    setIsOpen(false);
  };
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);


  const loginModalRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (loginModalRef.current && !loginModalRef.current.contains(event.target)) {
        handleStuClose()
        handleClose()
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  // let StudentAuth = localStorage.getItem("StudLog")
  // let EmployeeAuth = localStorage.getItem("EmpLog")
  const [PageLoader, setPageLoader] = useState(false)

  const bgvCheckClick = () => {
    setbgvAlert(false)
    setPageLoader(true);
    setTimeout(() => {
      setPageLoader(false);
      setbgvAlert(true)
    }, 2000);
  };


  const bgvCheck = () => {
    if (StudentAuth) {
      navigate("/My-Applied-Jobs")
    }
    else {
      navigate("/JobSeekerLogin")
    }
  }

  const [resumeAlert, setresumeAlert] = useState(false)
  const alertRef = useRef(null);
  useEffect(() => {
    const handleClickOutside = (event) => {
      // If clicked outside alert box and it's open
      if (alertRef.current && !alertRef.current.contains(event.target)) {
        setresumeAlert(false); // close the alert
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  const [consultAlert, setconsultAlert] = useState(false)
  const consultAlertRef = useRef(null);
  useEffect(() => {
    const handleClickOutside = (event) => {
      // If clicked outside alert box and it's open
      if (consultAlertRef.current && !consultAlertRef.current.contains(event.target)) {
        setconsultAlert(false); // close the alert
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);



  const [fraudAlert, setfraudAlert] = useState(false)
  const fraudalertRef = useRef(null);
  useEffect(() => {
    const handleClickOutside = (event) => {
      // If clicked outside alert box and it's open
      if (fraudalertRef.current && !fraudalertRef.current.contains(event.target)) {
        setfraudAlert(false); // close the alert
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const [bgvAlert, setbgvAlert] = useState(false)
  const alertbgvRef = useRef(null);
  useEffect(() => {
    const handleClickOutside = (event) => {
      // If clicked outside alert box and it's open
      if (alertbgvRef.current && !alertbgvRef.current.contains(event.target)) {
        setbgvAlert(false); // close the alert
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);


  return (
    <>

      {

        //  ............................................Jobseeker Login...............................................   
        screenSize.width > 750 ?

          StudentAuth || csprofile ?
            <>
              <div className={Styles.fullnavewrapper}>
                <div className={Styles.fullnavewrapperLS} >
                  <div style={{ display: "flex" }}>
                    <i style={{ fontSize: "Large", color: "white", zIndex: "1000", }}
                      className={ShowBigSideNave ? "fas fa-times" : "fas fa-bars"} onClick={() => { ChangeSideNaveBar(); props.setSearchClick((currentValue) => !currentValue) }}>
                    </i>
                    <i style={{ color: "white", fontSize: "18px", visibility: props.searchClick ? "hidden" : "visible" }}
                      class=" fa fa-search" onClick={() => { ChangeSideNaveBar(); props.setSearchClick((currentValue) => !currentValue) }} ></i>
                  </div>
                  <div className={Styles.PakkaJobWrapper}>
                    <img className={Styles.IwalkinLogologo} src={PakkaJobLogo} />
                  </div>
                  <div><NavLink to="/alljobs" className={Styles.AllJobJobSeeker} style={navLinkStyles}>All Jobs </NavLink>
                  </div>
                  <div><NavLink to="/resumes" className={Styles.AllJobJobSeeker} style={navLinkStyles}>
                    Resume Builder <sup style={{ border: "2px solid white", borderRadius: "25px", padding: "1px", fontFamily: "monospace" }}>Beta</sup> </NavLink></div>
                  {/* <div><NavLink to="/consultation-services" className={Styles.AllJobJobSeeker}  style={navLinkStyles}>Consultation Services </NavLink>
                  </div> */}


                  <div ref={dropdownRef} style={{ position: "relative" }}>

                    <div style={{ display: "flex", marginTop: "-5px" }}>
                      <button
                        onClick={() => setIsOpen((prev) => !prev)}
                        style={{
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          fontSize: "24px",
                          color: "#007bff",
                        }}
                      >
                        <img className={Styles.jobLocationImage} src={location} alt="Location" />
                      </button>
                      <p style={{ marginTop: "17px", fontWeight: "bold", color: "white" }}>
                        {props.selectedlocationOption?.label}
                      </p>
                    </div>



                    {isOpen && (
                      <div
                        style={{
                          position: "absolute",
                          top: "45px",
                          left: "-18px",
                          background: "white",
                          color: "black",
                          borderRadius: "20px",
                          width: "160px",
                          padding: "15px",
                          boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
                          animation: "fadeIn 0.2s ease-in-out",
                        }}
                      >

                        <div
                          style={{
                            position: "absolute",
                            top: "-9px",
                            left: "25px",
                            width: "0",
                            height: "0",
                            borderLeft: "10px solid transparent",
                            borderRight: "10px solid transparent",
                            borderBottom: "10px solid white",
                          }}
                        ></div>


                        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                          {props.options.map((option) => (
                            <li
                              key={option.value}
                              onClick={() => handleSelect(option)}
                              style={{
                                display: "flex",
                                alignItems: "center",
                                padding: "10px",
                                cursor: option.value === "Bangalore" ? "pointer" : "default",
                                borderRadius: "10px",
                                color: option.value !== "Bangalore" ? "gray" : "black",
                              }}
                            >
                              <img
                                src={option.img}
                                alt={option.label}
                                style={{ width: "22px", height: "22px", marginRight: "12px" }}
                              />
                              <span>{option.label}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>



                </div>

                <div className={Styles.fullnavewrapperRS} >
                  <div ref={alertbgvRef} style={{ position: "relative" }}>
                    {/* <NavLink onClick={()=>setbgvAlert((prev)=>prev=!prev)} className={` ${Styles.HomeSearchCandidate}`}>Background check */}
                    {/* <sup style={{border:"2px solid white",borderRadius:"25px",padding:"2px"}}>Beta</sup>
                      </NavLink> */}

                    {bgvAlert && (

                      <div style={{
                        width: '350px',
                        padding: '20px',
                        backgroundColor: 'rgb(40,4,99)',
                        color: 'white',
                        fontSize: '12px',
                        borderRadius: '5px',
                        position: 'absolute',
                        top: '45px',
                        right: '-108%',
                        zIndex: 9999,
                        textAlign: 'center',
                      }}>
                        The background check feature on Pakka Job allows jobseekers to conduct background checks on companies to
                        <br></br>
                        ensure credibility. To access this feature you need to navigate to <span onClick={() => navigate("/My-Applied-Jobs")} style={{ backgroundColor: "green", cursor: "pointer" }}>My Applied Jobs</span> and click on the company Name
                        {/* You must be logged in to our portal to access this feature. */}

                      </div>




                    )
                    }
                  </div>
                  <div>
                    <img className={`${Styles.Icon} ${Styles.JobSeekerprofileIcon

                      }`} src={loginuser} ref={imgRef} onClick={() => setShowprofile((prev) => !prev)} />

                    {showprofile ?
                      <div className={Styles.Alldownwrapper} >
                        <div className={Styles.JobSeekerdropdownwrapper} ref={menuRef} >

                          {csprofile ?
                            <p className={Styles.text} ref={menuRef} onClick={mycscprofile} >My profile</p>
                            : <p className={Styles.text} ref={menuRef} onClick={myprofile}>My profile</p>
                          }

                          {/* {!csprofile && */}
                            <p className={Styles.text} ref={menuRef} onClick={MyJobApplied}>Jobs Applied</p>
                            {/* } */}
                          {/* <p className={Styles.text} ref={menuRef} onClick={MyDrivesApplied}>Registered <br></br>Walkin Drives</p> */}

                          {csprofile &&
                            <p className={Styles.text} ref={menuRef} onClick={mycreatedresume} >My Created <br></br>Resume</p>
                          }
                          <p className={Styles.text} ref={menuRef} onClick={AskQuestion}>Ask Question</p>
                          <p className={Styles.text} ref={menuRef} onClick={StudlogOut}>Logout</p>

                        </div>
                      </div>
                      : ""}
                  </div>
                  {/* <div>
                {props.flashVisible && (
                       <div className={Styles.blast}>
                         <img
                           onClick={reDirecttoDrive}
                           src="/drive.png"
                           alt="Walk-in Drive"
                           style={{ width: "60px", borderRadius: "5px", marginTop: "-10px" }}
                         />
                       </div>
                     )}
                </div> */}
                  <div>
                    {
                      //  <div className={Styles.blast}>
                      //    <img
                      //      onClick={reDirecttoFraud}
                      //      src="/report-fraud.png"
                      //      alt="Walk-in Drive"
                      //      ref={driveImgRef}
                      //      style={{ width: "60px", borderRadius: "5px", marginTop: "-10px" }}
                      //    />
                      //  </div>
                    }
                  </div>
                </div>
              </div>
              <div className="BigNavWrapper" style={{
                marginTop: "-6px",
                marginLeft: ShowBigSideNave ? "-5px" : "-215px"
              }}>

                <BigSidebarNav jobSeekersearch={props.jobSeekersearch} searchcarrer={props.searchcarrer} searchBlog={props.searchBlog} setSearchClick={props.setSearchClick} searchs={props.searchs} search={props.search} searchKey={props.searchKey} searchIcon={props.searchIcon} ChangeSideNaveBar={ChangeSideNaveBar} />
              </div>


            </>

            // ..........................................Emplyee login.......................................................              
            :

            (EmployeeAuth) ?
              <>
                <div className={Styles.fullnavewrapper}>
                  <div className={Styles.empFullnavewrapperLS}>
                    <div>
                      <div style={{ display: "flex" }}>
                        <i style={{ fontSize: "Large", color: "white", zIndex: "1000", }}
                          className={ShowBigSideNave ? "fas fa-times" : "fas fa-bars"} onClick={() => { ChangeSideNaveBar(); props.setSearchClick((currentValue) => !currentValue) }}>
                        </i>
                        <i style={{ color: "white", fontSize: "18px", visibility: props.searchClick ? "hidden" : "visible" }}
                          class=" fa fa-search" onClick={() => { ChangeSideNaveBar(); props.setSearchClick((currentValue) => !currentValue) }} ></i>
                      </div>
                      <div className="BigNavWrapper" style={{ marginLeft: ShowBigSideNave ? "-5px" : "-215px" }}>
                        <BigSidebarNav jobSeekersearch={props.jobSeekersearch} searchcarrer={props.searchcarrer} searchBlog={props.searchBlog} setSearchClick={props.setSearchClick} searchs={props.searchs} search={props.search} searchKey={props.searchKey} searchIcon={props.searchIcon} ChangeSideNaveBar={ChangeSideNaveBar} />
                      </div>
                    </div>
                    <div className={Styles.PakkaJobWrapper}>
                      <img className={Styles.IwalkinLogologo} src={PakkaJobLogo} />
                    </div>
                    <div>
                      <NavLink to="/PostJobs" className={Styles.PostJobLink} style={navLinkStyles}>Post a Job</NavLink>
                    </div>
                    {screenSize.width > 850 &&
                      <div ref={dropdownRef} style={{ position: "relative" }}>

                        <div style={{ display: "flex", marginTop: "-5px" }}>
                          <button
                            onClick={() => setIsOpen((prev) => !prev)}
                            style={{
                              background: "none",
                              border: "none",
                              cursor: "pointer",
                              fontSize: "24px",
                              color: "#007bff",
                            }}
                          >
                            <img className={Styles.jobLocationImage} src={location} alt="Location" />
                          </button>
                          <p style={{ marginTop: "17px", fontWeight: "bold", color: "white" }}>
                            {props.selectedlocationOption?.label}
                          </p>
                        </div>


                        {isOpen && (
                          <div
                            style={{
                              position: "absolute",
                              top: "45px",
                              left: "-18px",
                              background: "white",
                              color: "black",
                              borderRadius: "20px",
                              width: "160px",
                              padding: "15px",
                              boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
                              animation: "fadeIn 0.2s ease-in-out",
                            }}
                          >

                            <div
                              style={{
                                position: "absolute",
                                top: "-9px",
                                left: "25px",
                                width: "0",
                                height: "0",
                                borderLeft: "10px solid transparent",
                                borderRight: "10px solid transparent",
                                borderBottom: "10px solid white",
                              }}
                            ></div>


                            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                              {props.options.map((option) => (
                                <li
                                  key={option.value}
                                  onClick={() => handleSelect(option)}
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    padding: "10px",
                                    cursor: option.value === "Bangalore" ? "pointer" : "default",
                                    borderRadius: "10px",
                                    color: option.value !== "Bangalore" ? "gray" : "black",
                                  }}
                                >
                                  <img
                                    src={option.img}
                                    alt={option.label}
                                    style={{ width: "22px", height: "22px", marginRight: "12px" }}
                                  />
                                  <span>{option.label}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    }
                  </div>
                  <div className={Styles.empFullnavewrapperRS}>
                    <div ref={alertbgvRef} style={{ position: "relative" }}>
                      {/* <NavLink onClick={()=>setbgvAlert((prev)=>prev=!prev)} className={` ${Styles.HomeSearchCandidate}`}>Background check
                      <sup style={{border:"2px solid white",borderRadius:"25px",padding:"2px"}}>Beta</sup>
                      </NavLink> */}
                      {/* 
                      {bgvAlert&& (
                       
                       <div  style={{
                         width: '350px',
                         padding: '20px',
                         backgroundColor: 'rgb(40,4,99)',
                         color: 'white',
                         fontSize: '12px',
                         borderRadius: '5px',
                         position: 'absolute',
                         top: '45px',
                         right: '-108%',
                         zIndex: 9999,
                         textAlign: 'center',
                       }}> */}
                      {/* The background check feature on ITWalk.com  allows jobseekers to conduct background checks on companies to ensure credibility.

                         </div>
                       
                     )
                     } */}
                    </div>
                    <div>
                      <NavLink to="/Post-Help-Questions" className={Styles.PostHelpLink} style={navLinkStyles}>Post Help Questions</NavLink>
                    </div>
                    {/* <div>
                 <NavLink to="/PostDrives" className={Styles.PostDriveLink} style={navLinkStyles}>Post Walkin Drive</NavLink>
                 </div> */}
                    <div>
                      <NavLink to="/Search-Candidate" className={Styles.SearchCandidates} style={navLinkStyles}>Employer Home</NavLink>
                    </div>
                    <div>
                      <img className={`${Styles.Icon} ${Styles.EmpProfileIcon}`} src={loginuser} ref={imgRef} onClick={() => setShowprofile((prev) => !prev)} />
                      {showprofile ?
                        <div className={Styles.Alldownwrapper} >
                          <div className={Styles.Empdropdownwrapper} ref={menuRef} >
                            <p className={Styles.text} ref={menuRef} onClick={EmployeeProfile} >My profile</p>
                            <p className={Styles.text} ref={menuRef} onClick={mypostedjob}>My posted Jobs</p>
                            {/* <p className={Styles.text} ref={menuRef} onClick={myposteddrive}>My posted Drives</p> */}
                            {/* <p className={Styles.text} ref={menuRef} onClick={hrDashboard}>HR/Employer<br></br> Dashboard</p> */}
                            <p className={Styles.text} ref={menuRef} onClick={mypostedArticle}>Posted Articles</p>
                            <p className={Styles.text} ref={menuRef} onClick={PostBlogs}>Write Article</p>
                            <p className={Styles.text} ref={menuRef} onClick={logutEmp}>Logout</p>
                          </div>
                        </div>
                        : ""}
                    </div>
                    {/* <div>
                 {props.flashVisible && (
                       <div className={Styles.blast}>
                         <img
                           onClick={reDirecttoDrive}
                           src="/drive.png"
                           alt="Walk-in Drive"
                           ref={driveImgRef}
                           style={{ width: "60px", borderRadius: "5px", marginTop: "-10px" }}
                         />
                       </div>
                     )}
                 </div>  */}
                    <div>
                      {
                        <div className={Styles.blast}>
                          <img
                            onClick={reDirecttoFraud}
                            src="/report-fraud.png"
                            alt="Walk-in Drive"
                            ref={driveImgRef}
                            style={{ width: "60px", borderRadius: "5px", marginTop: "-10px" }}
                          />
                        </div>
                      }
                    </div>
                  </div>

                </div>

              </>
              // ............Admin Login...................... SuperAdminLogin
              :
              (adminLogin) ?
                <>
                  <div className={Styles.fullnavewrapper}>
                    <div className={Styles.logoWrapper}>
                      <NavLink > <img className={Styles.logo} src={logo} /> </NavLink>
                    </div>
                    <div className={Styles.linkWrapper}>
                      {/* <NavLink to="/BIAddmin@Profile" className={Styles.link} style={navLinkStyles}>All </NavLink> */}
                      <NavLink to="/" className={Styles.HomeJobs} style={navLinkStyles}>
                        <i style={{ marginLeft: 0, marginRight: "5px" }} class="fa-solid fa-house"></i>
                        Home</NavLink>


                      <NavLink to="/AboutUs" className={`${Styles.Aboutlink}`} style={navLinkStyles} >About Us</NavLink>
                      <NavLink to="/Services" className={Styles.link} style={navLinkStyles}>Services</NavLink>
                      <NavLink to="/BIAddmin@PostJob" className={Styles.link} style={navLinkStyles}> Post Job</NavLink>
                      <NavLink to="/BIAddmin@AdminCareerPostJobs" className={Styles.link} style={navLinkStyles}>Career Job Post</NavLink>
                      <NavLink to="/Blogs" className={Styles.link} style={navLinkStyles}>Blogs</NavLink>
                      <NavLink to="/BIAddmin@Last24Hours" className={Styles.link} style={navLinkStyles}>Recent Job</NavLink>
                      <NavLink to="/BIAddmin@AllCSCAdmin" className={Styles.link} style={navLinkStyles}>ALL CSC</NavLink>
                      {/* <p onClick={()=>{navigate("/Blogs")}} className={`${Styles.textinMobileSodeBar} `}>Blogs </p> */}

                      <div className={`${Styles.link} ${Styles.AdminIconeWrapper}`}>
                        <img className={`${Styles.Icon} ${Styles.profileIcon}`} src={loginuser} ref={imgRef} onClick={() => setShowprofile((prev) => !prev)} />
                      </div >
                    </div>
                  </div>
                  {/* .....................drop down............ */}
                  {showprofile ?
                    <div className={Styles.Alldownwrapper} >

                      <div style={{ marginLeft: "-3%" }} className={Styles.Admindropdownwrapper} ref={menuRef} >
                        {/* <p className={Styles.text} ref={menuRef} >My profile</p>

                      <p className={Styles.text} ref={menuRef} >Update BIAdd@PostedCareerJobs</p> */}
                        <p className={Styles.text} ref={menuRef} onClick={() => { navigate("BIAdd@PostedCareerJobs") }}>Posted Career Jobs</p>
                        <p className={Styles.text} ref={menuRef} onClick={() => { navigate("BIAdd@AdminPostedJobs") }}>Admin Posted Jobs</p>

                        <p className={Styles.text} ref={menuRef} onClick={AdminlogOut}>Logout</p>

                      </div>
                    </div>
                    : ""}
                  {/* .........only for Super Admin */}
                  {SuperAdminLogin ?
                    <div className={Styles.Supfullnavewrapper}>
                      <div className={Styles.linkWrapper} style={{ marginLeft: "1%" }}>

                        {/* <NavLink to="/BIAddmin@AllJobs" style={navLinkStyles} className={Styles.linkSuperAdmin}>All Jobs </NavLink> */}
                        <NavLink to="BIAddmin@AllEmployees" className={Styles.linkSuperAdmin} style={navLinkStyles}>All Employers</NavLink>
                        <NavLink to="BIAddmin@AllJobSeekers" className={Styles.linkSuperAdmin} style={navLinkStyles}>All Jobseekers</NavLink>
                        <NavLink to="BIAddmin@AdminUpdate" className={Styles.linkSuperAdmin} style={navLinkStyles}> UpdateWebsite</NavLink>
                        <NavLink to="BIAddmin@AllIds" className={Styles.linkSuperAdmin} style={navLinkStyles}> All Email Id's</NavLink>
                        <NavLink to="BIAddAdminAccess" className={Styles.linkSuperAdmin} style={navLinkStyles}> Admin Access</NavLink>
                        <NavLink to="BIAddmin@ArchivedUser" className={Styles.linkSuperAdmin} style={navLinkStyles}> Archive Jobseeker</NavLink>
                        <NavLink to="BIAddmin@ArchiveJobs" className={Styles.linkSuperAdmin} style={navLinkStyles}> Archived Jobs</NavLink>
                        <NavLink to="BIAddmin@DeletedJobs" className={Styles.linkSuperAdmin} style={navLinkStyles}> Deleted Jobs</NavLink>
                        <NavLink to="BIAddmin@DeletedBlogs" className={Styles.linkSuperAdmin} style={navLinkStyles}> Deleted Blogs</NavLink>
                        <NavLink to="/BIAddmin@EKhataRequests" className={Styles.linkSuperAdmin} style={navLinkStyles}>e-Khata Requests</NavLink>
                      </div>
                    </div>
                    : ""}

                </>
                // ............................................Home Nave....................................................      
                :
                <>
                  <div className={Styles.fullnavewrapper}>
                    <div className={Styles.fullnavewrapperLS}>
                      <div>
                        <div style={{ display: "flex" }}>
                          <i style={{ fontSize: "Large", color: "white", zIndex: "1000", }}
                            className={ShowBigSideNave ? "fas fa-times" : "fas fa-bars"} onClick={() => { ChangeSideNaveBar(); props.setSearchClick((currentValue) => !currentValue) }}>
                          </i>
                          <i style={{ color: "white", fontSize: "18px", visibility: props.searchClick ? "hidden" : "visible" }}
                            class=" fa fa-search" onClick={() => { ChangeSideNaveBar(); props.setSearchClick((currentValue) => !currentValue) }} ></i>
                        </div>
                        <div className="BigNavWrapper" style={ShowBigSideNave ? { marginLeft: "-5px" } : { marginLeft: "-215px" }} >
                          <BigSidebarNav empSearchNoLogin={props.empSearchNoLogin} jobSeekersearch={props.jobSeekersearch} searchcarrer={props.searchcarrer} searchBlog={props.searchBlog} setSearchClick={props.setSearchClick} setShowMobileSearchIcon={props.setShowMobileSearchIcon} search={props.search} searchKey={props.searchKey} searchIcon={props.searchIcon} ChangeSideNaveBar={ChangeSideNaveBar} />
                        </div>
                      </div>
                      <div>
                        <div className={Styles.PakkaJobWrapper}>
                          <img className={Styles.IwalkinLogologo} src={PakkaJobLogo} />
                        </div>
                      </div>
                      <div>
                        <NavLink to="/" className={Styles.HomeJobs} style={navLinkStyles}><i style={{ marginLeft: 0, marginRight: "5px" }} class="fa-solid fa-house"></i>Home</NavLink>
                      </div>
                      {/* <div ref={alertRef} style={{position:"relative"}}> */}
                      <div onClick={() => {
                        navigate("/resumes", {
                          state: { logoutresume: true },
                        })
                      }} className={Styles.AllJobJobSeeker} style={{ cursor: "pointer" }}>
                        Resume Builder <sup style={{ border: "2px solid white", borderRadius: "25px", padding: "1px", fontFamily: "monospace" }}>Beta</sup></div>
                      {/*   {resumeAlert&&
                         <>
                            <div
        style={{
          width: '300px',
          padding: '20px',
          backgroundColor: 'rgb(40,4,99)',
          color: 'white',
          fontSize: '12px',
          borderRadius: '5px',
          position: 'fixed',
          top: '17%',
          left: '32%',
          transform: 'translate(-50%, -50%)',
          zIndex: 9999,
          boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
          textAlign: 'center',
        }}
        
        > 
        
        Login as a Job Seeker to explore opportunities and create a strong resume!
          <div  style={{ marginTop: '15px', display:"flex", justifyContent:"center", gap:"5px" }}>
            <button
              onClick={() => { 
                navigate("/Job-Seeker-Login", {
                state: { loginpage: "resume" },
              }); setresumeAlert(false)}}
              style={{
                padding: '8px 16px',
                backgroundColor: '#4CAF50',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              Ok
            </button>
            <button
              onClick={()=> setresumeAlert(false)}
              style={{
                padding: '8px 16px',
                backgroundColor: '#4CAF50',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              Cancel
            </button>
          </div>
        </div>
                         </>

                         }
                        </div> */}
                      {/* <div><NavLink to="/consultation-services" className={Styles.AllJobJobSeeker}  style={navLinkStyles}>Consultation Services </NavLink></div> */}

                      {/* <div ref={consultAlertRef} style={{position:"relative"}}>
                        <div onClick={()=>setconsultAlert((prev)=>prev=!prev)} className={Styles.AllJobJobSeeker} style={{cursor:"pointer"}}>
                           Consultation Services </div>
                         {consultAlert&&
                         <>
                            <div
        style={{
          width: '300px',
          padding: '20px',
          backgroundColor: 'rgb(40,4,99)',
          color: 'white',
          fontSize: '12px',
          borderRadius: '5px',
          position: 'fixed',
          top: '17%',
          left: '32%',
          transform: 'translate(-50%, -50%)',
          zIndex: 9999,
          boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
          textAlign: 'center',
        }}
        
        > 
        
        Login as a Jobseeker to explore personalized consultation services designed to boost your career
          <div  style={{ marginTop: '15px', display:"flex", justifyContent:"center", gap:"5px" }}>
            <button
              onClick={() => { 
                navigate("/Job-Seeker-Login", {
                state: { loginpage: "consult" },
              }); setconsultAlert(false)}}
              style={{
                padding: '8px 16px',
                backgroundColor: '#4CAF50',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              Ok
            </button>
            <button
              onClick={()=> setconsultAlert(false)}
              style={{
                padding: '8px 16px',
                backgroundColor: '#4CAF50',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              Cancel
            </button>
          </div>
        </div>
                         </>

                         }
                        </div> */}



                      <div ref={dropdownRef} style={{ position: "relative" }}>

                        <div style={{ display: "flex", marginTop: "-5px" }}>
                          <button
                            onClick={() => setIsOpen((prev) => !prev)}
                            style={{
                              background: "none",
                              border: "none",
                              cursor: "pointer",
                              fontSize: "24px",
                              color: "#007bff",
                            }}
                          >
                            <img className={Styles.jobLocationImage} src={location} alt="Location" />
                          </button>
                          <p style={{ marginTop: "17px", fontWeight: "bold", color: "white" }}>
                            {props.selectedlocationOption?.label}
                          </p>
                        </div>


                        {isOpen && (
                          <div
                            style={{
                              position: "absolute",
                              top: "45px",
                              left: "-18px",
                              background: "white",
                              color: "black",
                              borderRadius: "20px",
                              width: "160px",
                              padding: "15px",
                              boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
                              animation: "fadeIn 0.2s ease-in-out",
                            }}
                          >

                            <div
                              style={{
                                position: "absolute",
                                top: "-9px",
                                left: "25px",
                                width: "0",
                                height: "0",
                                borderLeft: "10px solid transparent",
                                borderRight: "10px solid transparent",
                                borderBottom: "10px solid white",
                              }}
                            ></div>


                            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                              {props.options.map((option) => (
                                <li
                                  key={option.value}
                                  onClick={() => handleSelect(option)}
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    padding: "10px",
                                    cursor: option.value === "Bangalore" ? "pointer" : "default",
                                    borderRadius: "10px",
                                    color: option.value !== "Bangalore" ? "gray" : "black",
                                  }}
                                >
                                  <img
                                    src={option.img}
                                    alt={option.label}
                                    style={{ width: "22px", height: "22px", marginRight: "12px" }}
                                  />
                                  <span>{option.label}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className={Styles.fullnavewrapperRS}>
                      {/* <div>
                      <NavLink to="/fraud-form" className={` ${Styles.HomeSearchCandidate}`} style={navLinkStyles}>Fraud </NavLink>
                      </div> */}
                      <div ref={alertbgvRef} style={{ position: "relative" }}>
                        {/* <NavLink  onClick={bgvCheckClick}  className={` ${Styles.HomeSearchCandidate}`}  style={{ textDecoration: "none", border: "none", outline: "none" }}>Background check
                      <sup style={{border:"2px solid white",borderRadius:"25px",padding:"2px"}}>Beta</sup>
                      </NavLink> */}

                        {PageLoader ?
                          <div style={{ display: "flex", justifyContent: "center", position: "absolute", marginTop: "-30px", marginLeft: "30px" }}>
                            <Puff height="80" width="80" color="#4fa94d" ariaLabel="bars-loading" wrapperStyle={{ marginTop: "50px" }} />
                          </div> : ""
                        }

                        <div>
                          {bgvAlert && (

                            <div style={{
                              width: '350px',
                              padding: '20px',
                              backgroundColor: 'rgb(40,4,99)',
                              color: 'white',
                              fontSize: '12px',
                              borderRadius: '5px',
                              position: 'absolute',
                              top: '45px',
                              left: '0%',
                              zIndex: 9999,
                              textAlign: 'center',
                            }}>
                              The background check feature on Pakka Job allows both employers and jobseekers to verify profiles. Employers can assess a jobseeker’s background, while jobseekers can conduct background checks on companies to ensure credibility.<br></br>
                              You must be logged in to our portal to access this feature.<br></br>
                              Are you a Jobseeker or an Employer?


                              <div style={{ marginTop: '15px', display: "flex", justifyContent: "center", gap: "5px" }}>
                                <button
                                  onClick={() => { navigate("/JobSeekerLogin"); setbgvAlert(false) }}
                                  style={{
                                    padding: '8px 16px',
                                    backgroundColor: '#4CAF50',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '5px',
                                    fontSize: '12px',
                                    cursor: 'pointer',
                                  }}
                                >
                                  JobSeeker
                                </button>
                                <button
                                  onClick={() => { navigate("/EmployeeLogin"); setbgvAlert(false) }}
                                  style={{
                                    padding: '8px 16px',
                                    backgroundColor: '#4CAF50',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '5px',
                                    fontSize: '12px',
                                    cursor: 'pointer',
                                  }}
                                >
                                  Employer
                                </button>
                              </div>
                            </div>

                          )
                          }
                          {/* {bgvAlert&&
                         <>
                            <div
        style={{
          width: '350px',
          padding: '20px',
          backgroundColor: 'rgb(40,4,99)',
          color: 'white',
          fontSize: '12px',
          borderRadius: '5px',
          position: 'fixed',
          top: '22%',
          left: '60%',
          transform: 'translate(-50%, -50%)',
          zIndex: 9999,
          boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
          textAlign: 'center',
        }}
        
        > 
        
        The background check feature on ITWalk.com allows both employers and jobseekers to verify profiles. Employers can assess a jobseeker’s background, while jobseekers can conduct background checks on companies to ensure credibility.<br></br><br></br>
        Are you a Jobseeker or an Employer?
          <div  style={{ marginTop: '15px', display:"flex", justifyContent:"center", gap:"5px" }}>
            <button
              onClick={() => {navigate("/JobSeekerLogin");setbgvAlert(false)}}
              style={{
                padding: '8px 16px',
                backgroundColor: '#4CAF50',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
             JobSeeker
            </button>
            <button
             onClick={() => {navigate("/EmployeeLogin");setbgvAlert(false)}}
              style={{
                padding: '8px 16px',
                backgroundColor: '#4CAF50',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              Employer
            </button>
          </div>
        </div>
                         </>

                         } */}
                        </div>
                      </div>
                      <div>
                        <NavLink to="/Search-Candidate-Home" className={` ${Styles.HomeSearchCandidate}`} style={navLinkStyles}>Employer </NavLink>
                      </div>
                      <div>
                        <p className={` ${Styles.openAccount}`} ref={regRef} onClick={handleOpenAccont} >Open an Account</p>
                        {/* {
                           ShowRegister?
                           <div className={Styles.dropdownwrapperHomeRegistration} ref={newReg} >
                           <p onClick={()=>{navigate("/New-Registration");setShowRegister(false)}}>Employer Registration</p>
                           <p onClick={()=>{navigate("/Jobseeker-New-Registration");setShowRegister(false)}}>Job Seeker Registration</p>
                           </div>
                           :""
                         } */}

                        {ShowRegister ?
                          <div style={{ right: "17%", width: "100px" }} className={Styles.dropdownwrapperHomeRegistration} ref={regmenuRef} >
                            <p onClick={() => { handleEmpOpen(); handleStuClose(); setisEmpregCheck(true) }}>Employer Registration</p>
                            <p onClick={() => { handleStuOpen(); handleClose(); setisregCheck(true) }}>Job Seeker Registration</p>
                            <p
                              onClick={() => {
                                handleCSCOpen();
                                setcsreg(true);
                              }}
                              style={{

                                cursor: "pointer",
                              }}
                            >
                              <span style={{ color: "blue", fontWeight: "bold" }}>C</span>
                              <span style={{ color: "grey", fontWeight: "bold" }}>S</span>
                              <span style={{ color: "blue", fontWeight: "bold" }}>C</span>{" "}
                              Registration
                            </p>
                          </div>

                          : ""}
                      </div>
                      <div>
                        <img className={` ${Styles.HomeprofileIcon}`} src={loginuser} ref={imgRef} onClick={() => setShowprofile((prev) => !prev)} />
                        {showprofile ?
                          <div className={Styles.Alldownwrapper} >

                            <div style={{}} className={Styles.dropdownwrapperHome} ref={menuRef} >
                              <p onClick={() => { handleEmpOpen(); handleStuClose(); setisEmpregCheck(false) }}>Employer Login</p>
                              <p onClick={() => { handleStuOpen(); handleClose(); setisregCheck(false) }}>Job Seeker Login</p>
                              <p
                                onClick={() => {
                                  handleCSCOpen();
                                  setcsreg(false);
                                }}
                                style={{
                                  cursor: "pointer",
                                }}
                              >
                                <span style={{ color: "blue", fontWeight: "bold" }}>C</span>
                                <span style={{ color: "grey", fontWeight: "bold" }}>S</span>
                                <span style={{ color: "blue", fontWeight: "bold" }}>C</span>{" "}
                               & xerox center Login
                              </p>
                            </div>
                          </div>

                          : ""}
                      </div>
                      {/* <div>
                      {props.flashVisible && (
                       <div className={Styles.blast}>
                         <img
                           onClick={reDirecttoDrive}
                           src="/drive.png"
                           alt="Walk-in Drive"
                           ref={driveImgRef}
                           style={{ width: "60px", borderRadius: "5px", marginTop: "-10px" }}
                         />
                       </div>
                     )}
                      </div> */}
                      <div>
                        {
                          <div ref={fraudalertRef} style={{ position: "relative" }}>
                            <div style={{ position: "relative" }} className={Styles.blast}>
                              <img
                                onClick={() => setfraudAlert((prev) => prev = !prev)}
                                src="/report-fraud.png"
                                alt="Walk-in Drive"
                                ref={driveImgRef}
                                style={{ width: "60px", borderRadius: "5px", marginTop: "-10px" }}
                              />
                            </div>
                            {fraudAlert &&
                              <>
                                <div
                                  style={{
                                    width: '300px',
                                    padding: '20px',
                                    backgroundColor: 'rgb(40,4,99)',
                                    color: 'white',
                                    fontSize: '12px',
                                    borderRadius: '5px',
                                    position: 'fixed',
                                    top: '17%',
                                    right: '0%',
                                    transform: 'translate(-50%, -50%)',
                                    zIndex: 9999,
                                    boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
                                    textAlign: 'center',
                                  }}

                                >

                                  Login to Report Fraud
                                  <div style={{ marginTop: '15px', display: "flex", justifyContent: "center", gap: "5px" }}>
                                    <button
                                      onClick={() => {
                                        navigate("/Job-Seeker-Login", {
                                          state: { loginpage: "fraud-form" },
                                        }); setfraudAlert(false)
                                      }}
                                      style={{
                                        padding: '8px 16px',
                                        backgroundColor: '#4CAF50',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '5px',
                                        fontSize: '12px',
                                        cursor: 'pointer',
                                      }}
                                    >
                                      Job Seeker Login
                                    </button>
                                    <button
                                      onClick={() => {
                                        navigate("/EmployeeLogin", {
                                          state: { loginpage: "fraud-form" },
                                        }); setfraudAlert(false)
                                      }}
                                      style={{
                                        padding: '8px 16px',
                                        backgroundColor: '#4CAF50',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '5px',
                                        fontSize: '12px',
                                        cursor: 'pointer',
                                      }}
                                    >
                                      Employer Login
                                    </button>
                                  </div>
                                </div>
                              </>

                            }
                          </div>

                        }
                      </div>
                    </div>
                  </div>

                  <>
                    <div ref={loginModalRef}>
                      <CSCModal isregCheck={csreg} isCSCOpen={CSCopen} onClose={() => { handleCSCClose() }} />
                      <StuModal isregCheck={isregCheck} isStuOpen={Stuopen} onClose={() => { handleStuClose() }} />
                      <Modal isEmpregCheck={isEmpregCheck} isOpen={open} onClose={() => { handleClose() }} />
                    </div>
                  </>

                </>

          :    //OR  mobile Nave


          //  ............................................Jobseeker Login...Mobile view............................................   
          // StudentAuth ?
          StudentAuth || csprofile ?

            <>
              <div className={Styles.fullnavewrapper}>
                <div className={Styles.fullnavewrapperLSMobile}>
                  <div>
                    <div style={{ display: "flex" }}>
                      <i style={{ fontSize: "Large", color: "white", zIndex: "1000", }}
                        className={props.ShowSideNave ? "fas fa-times" : "fas fa-bars"} ref={SimgRef} onClick={() => { props.setShowSideNave((prev) => !prev); props.setSearchClick((currentValue) => !currentValue); props.setShowMobileSearchIcon((currentValue) => !currentValue) }}>
                      </i>
                      <i style={{ visibility: props.showMobileSearchIcon ? "visible" : "hidden", color: "white", fontSize: "18px", cursor: "pointer", zIndex: "999" }} onClick={() => { props.setShowSideNave((prev) => !prev); props.setSearchClick((currentValue) => !currentValue); props.setShowMobileSearchIcon((currentValue) => !currentValue) }}
                        class="searchicon fa fa-search" ></i>
                    </div>
                  </div>

                  <div className={Styles.PakkaJobWrapper} style={{ marginTop: "13px", width: "96px", position: "relative" }}>

                    <img className={Styles.MobIwalkinLogologo} src={PakkaJobLogo} />
                    {showprofile ?
                      <div className={Styles.Alldownwrapper} >
                        <div className={Styles.MobJobseekerDropdownwrapperlogin} ref={menuRef} >
                          {csprofile ?
                            <p className={Styles.text} ref={menuRef} onClick={mycscprofile} >My profile</p>
                            : <p className={Styles.text} ref={menuRef} onClick={myprofile}>My profile</p>
                          }
                          <p className={Styles.text} ref={menuRef} onClick={MyJobApplied}>Jobs Applied</p>
                          {/* <p className={Styles.text} ref={menuRef} onClick={MyDrivesApplied}>Registered <br></br>Walkin Drives</p> */}
                          {csprofile &&
                            <p className={Styles.text} ref={menuRef} onClick={mycreatedresume} >My Created <br></br>Resume</p>
                          }
                          <p className={Styles.text} ref={menuRef} onClick={AskQuestion}>Ask Question</p>

                          <p className={Styles.text} ref={menuRef} onClick={StudlogOut}>Logout</p>

                        </div>
                      </div>
                      : ""}
                  </div>

                </div>

                <div className={Styles.fullnavewrapperRSMobile} style={{ marginRight: "11px" }}>
                  <div className={Styles.resumeMenuVisible}><NavLink to="/resumes" className={Styles.AllJobJobSeeker}  ><sup style={{ border: "2px solid white", borderRadius: "25px", padding: "1px", fontFamily: "monospace" }}>Beta</sup> <br></br>Resume<br></br> Builder </NavLink></div>

                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <div className={Styles.allJobMobspl}> <NavLink to="/alljobs" className={`${Styles.Moblink} ${Styles.AlllJobs}`} >All Jobs </NavLink> </div>
                    <div className={Styles.resumeMenuVisibleMob}><NavLink to="/resumes" className={Styles.AllJobJobSeeker}  > Resume Builder
                      <sup style={{ border: "2px solid white", borderRadius: "25px", padding: "2px" }}>Beta</sup> </NavLink></div>
                  </div>
                  <div>

                    <img className={`${Styles.Icon} ${Styles.MobJobseekerProfileIcon}`} src={loginuser} ref={imgRef} onClick={() => setShowprofile((prev) => !prev)} />

                  </div>
                  {/* <div>
                {props.flashVisible && (
                       <div className={Styles.blast} style={{cursor:"pointer"}}>
                         <img
                           onClick={reDirecttoDrive}
                           src="/drive.png"
                           alt="Walk-in Drive"
                           style={{zIndex:"999", width: "50px", borderRadius: "5px",marginTop:"-10px" }}
                         />
                       </div>
                     )}
                </div> */}
                </div>
              </div>

              <div ref={SmenuRef} className={`${Styles.MovileNavOptions} `}
                style={props.ShowSideNave ? { marginLeft: "0px" } : { marginLeft: "-380px" }} >

                <SidebarNav jobSeekersearch={props.jobSeekersearch} searchcarrer={props.searchcarrer} searchBlog={props.searchBlog} setShowMobileSearchIcon={props.setShowMobileSearchIcon} setShowSideNaveProps={props.setShowSideNave} search={props.search} searchKey={props.searchKey} searchIcon={props.searchIcon} />

              </div>

              {/* <div style={{ width:"30px"}}>

<i style={{ fontSize: "Large", color: "white", zIndex: "1000",  }}
className={props.ShowSideNave ? "fas fa-times" : "fas fa-bars"} ref={SimgRef} onClick={() => { props.setShowSideNave((prev) => !prev);props.setSearchClick((currentValue)=>!currentValue);props.setShowMobileSearchIcon((currentValue)=>!currentValue)}}>
</i>
</div>
               
                <div className={Styles.PakkaJobWrapper} style={{marginTop:"10px"}}>
                
                        <img className={Styles.MobIwalkinLogologo} src={PakkaJobLogo} />

                </div>
              
                <div className={Styles.linkWrapper}>

                  <NavLink to="/alljobs" className={`${Styles.Moblink} ${Styles.AlllJobs}`} >All Jobs </NavLink>
                  {props.flashVisible && (
                       <div className={Styles.blast} style={{cursor:"pointer",marginLeft:"21%"}}>
                         <img
                           onClick={reDirecttoDrive}
                           src="/drive.png"
                           alt="Walk-in Drive"
                           style={{zIndex:"999", width: "50px", borderRadius: "5px",marginTop:"-10px" }}
                         />
                       </div>
                     )}
                 

                  <div className={`${Styles.link} ${Styles.MobileIconeWrapper}`}>

                   
                    <img className={`${Styles.Icon} ${Styles.MobJobseekerProfileIcon}`} src={loginuser} ref={imgRef} onClick={() => setShowprofile((prev) => !prev)} />

                  </div >

                </div>
              </div>
             
              {showprofile ?
                <div className={Styles.Alldownwrapper} >

                  <div className={Styles.MobJobseekerDropdownwrapper} ref={menuRef} >
                    <p className={Styles.text} ref={menuRef} onClick={myprofile}>My profile</p>

                   

                    <p className={Styles.text} ref={menuRef} onClick={MyJobApplied}>Jobs Applied</p>
                    <p className={Styles.text} ref={menuRef} onClick={AskQuestion}>Ask Question</p>

                    <p className={Styles.text} ref={menuRef} onClick={StudlogOut}>Logout</p>

                  </div>
                </div>
                : ""}
                <div ref={SmenuRef} className={`${Styles.MovileNavOptions} `}
                    style={props.ShowSideNave ? { marginLeft: "0px" } : { marginLeft: "-380px" }} >
                   
                  <SidebarNav  jobSeekersearch={props.jobSeekersearch} searchcarrer={props.searchcarrer} searchBlog={props.searchBlog} setShowMobileSearchIcon={props.setShowMobileSearchIcon} setShowSideNaveProps={props.setShowSideNave} search={props.search} searchKey={props.searchKey} searchIcon={props.searchIcon}/>
              
                  </div> */}
            </>

            // ..........................................Emplyee login......Mobile View.................................................              
            :
            (EmployeeAuth) ?
              <>
                <div className={Styles.MobilEmployeeFullnavewrapper}>
                  <div className={Styles.empFullnavewrapperLSMobile}>
                    <div>
                      <div style={{ display: "flex" }}>
                        <i style={{ fontSize: "Large", color: "white", zIndex: "1000", }}
                          className={props.ShowSideNave ? "fas fa-times" : "fas fa-bars"} ref={SimgRef} onClick={() => { props.setShowSideNave((prev) => !prev); props.setSearchClick((currentValue) => !currentValue); props.setShowMobileSearchIcon((currentValue) => !currentValue) }}>
                        </i>
                        <i style={{ visibility: props.showMobileSearchIcon ? "visible" : "hidden", color: "white", fontSize: "18px", cursor: "pointer", zIndex: "999" }} onClick={() => { props.setShowSideNave((prev) => !prev); props.setSearchClick((currentValue) => !currentValue); props.setShowMobileSearchIcon((currentValue) => !currentValue) }} class="searchicon fa fa-search" ></i>
                      </div>

                    </div>

                    <div>
                      <img style={{ width: "80%" }} className={Styles.MobIwalkinLogologo} src={PakkaJobLogo} />
                    </div>
                    <div>
                      <NavLink to="/PostJobs" style={{ marginLeft: "-24%" }} className={`${Styles.Moblink} ${Styles.PostJob}`} >Post a Job</NavLink>
                    </div>
                  </div>

                  <div className={Styles.empFullnavewrapperRSMobile}>
                    <div>
                      <img style={{ marginLeft: "23px", position: "relative" }} className={`${Styles.Icon} ${Styles.EmpMobileProfileIcon}`} src={loginuser} ref={imgRef} onClick={() => setShowprofile((prev) => !prev)} />
                      {showprofile ?
                        <div className={Styles.EmpMobDropdownwrapperMobile} ref={menuRef} >
                          <p className={Styles.text} ref={menuRef} onClick={EmployeeProfile} >My profile</p>
                          <NavLink to="/postedjobs" className={`${Styles.text} `} > Posted jobs</NavLink>
                          <p className={Styles.text} ref={menuRef} onClick={myposteddrive}>Posted Drives</p>
                          <p className={Styles.text} ref={menuRef} onClick={mypostedArticle}>Posted Articles</p>
                          <p className={Styles.text} ref={menuRef} onClick={PostBlogs}>Write Article</p>
                          <p className={Styles.text} ref={menuRef} onClick={logutEmp}>Logout</p>
                        </div>
                        : ""}
                    </div>
                    {/* <div>
                    {props.flashVisible && (
                       <div className={Styles.blast} style={{cursor:"pointer",marginLeft:"21%"}}>
                         <img
                           onClick={reDirecttoDrive}
                           src="/drive.png"
                           alt="Walk-in Drive"
                           style={{ width: "50px", borderRadius: "5px",marginTop:"-10px" }}
                         />
                       </div>
                     )}
                    </div> */}
                  </div>

                </div>
                <div ref={SmenuRef} className={`${Styles.MovileNavOptions} `}
                  style={props.ShowSideNave ? { marginLeft: "0px" } : { marginLeft: "-380px" }} >

                  <SidebarNav jobSeekersearch={props.jobSeekersearch} searchcarrer={props.searchcarrer} searchBlog={props.searchBlog} setShowMobileSearchIcon={props.setShowMobileSearchIcon} setShowSideNaveProps={props.setShowSideNave} searchs={props.searchs} search={props.search} searchKey={props.searchKey} searchIcon={props.searchIcon} ChangeSideNaveBar={ChangeSideNaveBar} />
                </div>



              </>
              // ............Admin Login............Mobile View..........
              :
              (adminLogin) ?
                <>
                  <div className={Styles.fullnavewrapper}>
                    {/* <div className={Styles.logoWrapper}> */}
                    {/* <NavLink to="/" > <img className={Styles.Moblogo} src={logo} /> </NavLink> */}
                    <div className={Styles.PakkaJobWrapper}>
                      {/* <p className={Styles.PakkaJob}>Pakka Job</p>
                      <p className={Styles.onlyforITjobs}>Only for IT jobs</p> */}
                      <img className={Styles.MobIwalkinLogologo} src={PakkaJobLogo} />

                    </div>
                    {/* </div> */}
                    <div className={Styles.linkWrapper}>
                      <NavLink to="/BIAddmin@Profile" className={`${Styles.link} ${Styles.All}`} style={navLinkStyles}>All </NavLink>
                      <NavLink to="/BIAddmin@AllJobs" style={navLinkStyles} className={`${Styles.AllJobs} ${Styles.link}`}>AllJobs </NavLink>
                      <NavLink to="BIAddmin@AllEmployees" className={`${Styles.link} ${Styles.AllEmploy}`} style={navLinkStyles}> Employer</NavLink>
                      <NavLink to="BIAddmin@AllJobSeekers" className={`${Styles.link} ${Styles.AllJobseeker}`} style={navLinkStyles}> Jobseekers</NavLink>
                      {SuperAdminLogin && <NavLink to="/BIAddmin@EKhataRequests" className={`${Styles.link} ${Styles.AllJobseeker}`} style={navLinkStyles}>e-Khata</NavLink>}

                      <div className={`${Styles.link} ${Styles.IconeWrapper} ${Styles.AdminUser}`}>
                        <img className={`${Styles.Icon} ${Styles.profileIcon}`} src={loginuser} ref={imgRef} onClick={() => setShowprofile((prev) => !prev)} />
                      </div >
                    </div>
                  </div>
                  {/* .....................drop down...Mobile View......... */}
                  {showprofile ?
                    <div style={{ marginLeft: "-2%" }} className={Styles.Admindropdownwrapper} ref={menuRef} >
                      {/* <p className={Styles.text} ref={menuRef} >My profile</p> */}
                      {/* <p className={Styles.text} ref={menuRef} >Update profile</p> */}
                      <p className={Styles.text} ref={menuRef} onClick={AdminlogOut}>Logout</p>

                    </div>
                    : ""}
                </>
                // ............................................Home Nave....Mobile View................................................      
                :

                <>

                  <div className={Styles.fullnavewrapperMobile}>
                    <div className={Styles.fullnavewrapperRSMobile}>
                      <div>
                        <div style={{ display: "flex" }}>
                          <i style={{ fontSize: "Large", color: "white", zIndex: "1000", }}
                            className={props.ShowSideNave ? "fas fa-times" : "fas fa-bars"} ref={SimgRef} onClick={() => { props.setShowSideNave((prev) => !prev); props.setSearchClick((currentValue) => !currentValue); props.setShowMobileSearchIcon((currentValue) => !currentValue) }}>
                          </i>
                          <i style={{ visibility: props.showMobileSearchIcon ? "visible" : "hidden", color: "white", fontSize: "18px", cursor: "pointer", zIndex: "999", marginLeft: "6px" }} onClick={() => { props.setShowSideNave((prev) => !prev); props.setSearchClick((currentValue) => !currentValue); props.setShowMobileSearchIcon((currentValue) => !currentValue) }} class="searchicon fa fa-search" ></i>
                        </div>
                      </div>
                      <div>
                        <img className={Styles.MobIwalkinLogologo} src={PakkaJobLogo} />
                      </div>

                      <div style={{ display: "flex", flexDirection: "column" }}>

                        <div ref={alertRef} style={{ position: "relative", marginBottom: "-41px", zIndex: "999" }}>
                          <div onClick={() => {
                            navigate("/resumes", {
                              state: { logoutresume: true },
                            })
                          }} className={Styles.AllJobJobSeeker} style={{ cursor: "pointer" }}> Resume Builder
                            <sup style={{ border: "2px solid white", borderRadius: "25px", padding: "1px", fontFamily: "monospace" }}>Beta</sup>
                          </div>
                          {/* {resumeAlert&&
                         <>
                            <div
        style={{
          width: '75%',
          padding: '20px',
          backgroundColor: 'rgb(114, 99, 138)',
          color: 'white',
          fontSize: '12px',
          borderRadius: '5px',
          position: 'fixed',
          top: '20%',
          left: '47%',
          transform: 'translate(-50%, -50%)',
          zIndex: 9999,
          boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
          textAlign: 'center',
        }}
        
        > 
        
        Login as a Job Seeker to explore opportunities and create a strong resume!
          <div  style={{ marginTop: '15px', display:"flex", justifyContent:"center", gap:"5px" }}>
          <button
onClick={() => { 
  navigate("/Job-Seeker-Login", {
  state: { loginpage: "resume" },
}); setresumeAlert(false)}}              style={{
                padding: '8px 16px',
                backgroundColor: '#4CAF50',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              Ok
            </button>
            <button
              onClick={()=> setresumeAlert(false)}
              style={{
                padding: '8px 16px',
                backgroundColor: '#4CAF50',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              Cancel
            </button>
          </div>
        </div>
                         </>

                         } */}
                        </div>


                        <div ref={dropdownRef} style={{ position: "relative" }}>
                          <div style={{ display: "flex", marginTop: "11px" }}>
                            <button
                              onClick={() => setIsOpen((prev) => !prev)}
                              style={{ background: "none", border: "none", cursor: "pointer", fontSize: "24px", color: "#007bff", marginTop: "18px" }}>
                              <img className={Styles.jobLocationImage} src={location} alt="Location" />
                            </button>
                            <p style={{ marginTop: "38px", fontWeight: "bold", color: "white", width: "113px" }}>
                              {props.selectedlocationOption?.label}
                            </p>
                          </div>


                          {isOpen && (
                            <div
                              style={{
                                position: "fixed",
                                top: "57px",
                                left: "126px",
                                background: "white",
                                color: "black",
                                borderRadius: "20px",
                                width: "154px",
                                padding: "15px",
                                boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
                                animation: "fadeIn 0.2s ease-in-out",
                              }}
                            >

                              <div
                                style={{
                                  position: "absolute",
                                  top: "-9px",
                                  left: "25px",
                                  width: "0",
                                  height: "0",
                                  borderLeft: "10px solid transparent",
                                  borderRight: "10px solid transparent",
                                  borderBottom: "10px solid white",
                                }}
                              ></div>


                              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                                {props.options.map((option) => (
                                  <li
                                    key={option.value}
                                    onClick={() => handleSelect(option)}
                                    style={{
                                      display: "flex",
                                      alignItems: "center",
                                      padding: "10px",
                                      cursor: option.value === "Bangalore" ? "pointer" : "default",
                                      borderRadius: "10px",
                                      color: option.value !== "Bangalore" ? "gray" : "black",
                                    }}
                                  >
                                    <img
                                      src={option.img}
                                      alt={option.label}
                                      style={{ width: "22px", height: "22px", marginRight: "12px" }}
                                    />
                                    <span>{option.label}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className={Styles.fullnavewrapperLSMobile}>
                      {/* <div>
                          {props.flashVisible && (
                         <div className={Styles.blast} style={{cursor:"pointer"}}>
                          <img onClick={reDirecttoDrive} src="/drive.png" alt="Walk-in Drive" ref={driveImgRef} class={Styles.flashDriveHome}/>
                         </div>
                          )}
                      </div> */}
                      <div>
                        <img className={`${Styles.MobloginLogo} `} src={logIn} ref={imgRef} onClick={() => setShowprofile((prev) => !prev)} />
                        {showprofile ?
                          <div className={Styles.MobHomeDropdownwrapper} ref={menuRef} >
                            <p onClick={() => { navigate("/EmployeeLogin") }}>Employer Login </p>
                            <p onClick={() => { navigate("/JobSeekerLogin") }}>Job Seeker Login</p>
                            <p
                              onClick={() => {
                                navigate("/CSCLogin", { state: { loginpage: "cs" } });
                              }}
                              style={{

                                cursor: "pointer",
                              }}
                            >
                              <span style={{ color: "blue", fontWeight: "bold" }}>C</span>
                              <span style={{ color: "grey", fontWeight: "bold" }}>S</span>
                              <span style={{ color: "blue", fontWeight: "bold" }}>C</span>{" "}
                              Login
                            </p>
                          </div>
                          : ""}
                      </div>
                    </div>


                  </div>
                  {/* <div style={{ width:"30px"}}>

                    <i style={{ fontSize: "Large", color: "white", zIndex: "1000",  }}
                    className={props.ShowSideNave ? "fas fa-times" : "fas fa-bars"} ref={SimgRef} onClick={() => { props.setShowSideNave((prev) => !prev);props.setSearchClick((currentValue)=>!currentValue);props.setShowMobileSearchIcon((currentValue)=>!currentValue)}}>
                  </i>
                </div>
                                     
                    <div className={Styles.PakkaJobWrapperHomeMobile}>
                      
                        <img className={Styles.MobIwalkinLogologo} src={PakkaJobLogo} />
                       
                         {props.flashVisible && (
                       <div className={Styles.blast} style={{cursor:"pointer", marginLeft:"69%" }}>
                         <img
                           onClick={reDirecttoDrive}
                           src="/drive.png"
                           alt="Walk-in Drive"
                           ref={driveImgRef}
                           class={Styles.flashDriveHome}
                          
                         />
                       </div>
                     )}
                       
                    </div>

                   
                    <div className={Styles.MobileLoginIconWrapper}>

                      <img className={`${Styles.MobloginLogo} `} src={logIn} ref={imgRef} onClick={() => setShowprofile((prev) => !prev)} />
                      {showprofile ?
                        <div className={Styles.MobHomeDropdownwrapper} ref={menuRef} >
                          <p onClick={() => { navigate("/EmployeeLogin") }}>Employer Login </p>
                          <p onClick={() => { navigate("/JobSeekerLogin") }}>Job Seeker Login</p>
                        </div>
                        : ""}
                    </div>
                  </div> */}
                  {/* {ShowSideNave? */}
                  <div ref={SmenuRef} className={`${Styles.MovileNavOptions} `}
                    style={props.ShowSideNave ? { marginLeft: "0px" } : { marginLeft: "-380px" }} >
                    <SidebarNav empSearchNoLogin={props.empSearchNoLogin} jobSeekersearch={props.jobSeekersearch} searchcarrer={props.searchcarrer} searchBlog={props.searchBlog} setSearchClick={props.setSearchClick} setShowMobileSearchIcon={props.setShowMobileSearchIcon} setShowSideNaveProps={props.setShowSideNave} search={props.search} searchKey={props.searchKey} searchIcon={props.searchIcon} />
                  </div>
                  {/* {props.flashVisible && (
                       <div className={Styles.blast} style={{cursor:"pointer", marginLeft:"69%" }}>
                         <img
                           onClick={reDirecttoDrive}
                           src="/drive.png"
                           alt="Walk-in Drive"
                           ref={driveImgRef}
                           class={Styles.flashDriveHome}
                          
                         />
                       </div>
                     )} */}
                </>
      }

    </>

  )
}
export default Nav;
