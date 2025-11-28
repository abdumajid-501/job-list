import JobsList from "./components/JobsList"
import Navbar from "./components/Navbar"
import useFetch from "./hooks/useFetch";
import Loading from "./components/Loading";
import FilterSection from "./components/FilterSection";
import { useEffect, useState } from "react";




function App() {
  const [filteredSkills, setFilteredSkills] = useState([]);
  const [allJobs, setAllJobs] =useState([])

  const { data, loading } = useFetch();
  

  useEffect(() => {
    if (!filteredSkills.length) {
      setAllJobs(data)
    } else {
      setAllJobs((prev) => {
        return data.filter((job) => {
          return filteredSkills.every((s)=> job.skills.includes(s))
        })
      })
    }
  }, [data, filteredSkills.length]); 

  if (loading) {
    return <Loading />
  }
  
  return (
    <>
      <Navbar /> 
      <main className="relative pt-[77px] pb-[120px]">
        {Boolean(filteredSkills.length) && (<FilterSection filteredSkills={filteredSkills} setFilteredSkills={setFilteredSkills}
        />)}
        <div className="container">
          <JobsList
            setFilteredSkills={setFilteredSkills}
            data={allJobs}
          />
          </div>
      </main>
    </>
  )
}

export default App