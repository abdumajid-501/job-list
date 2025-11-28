import JobsItem from "./JobsItem"

function JobsList({ data, setFilteredSkills }) {
  return (
      <ul className="flex flex-col gap-6">
          {data && data.map((job) => {
            return <JobsItem
              setFilteredSkills={setFilteredSkills
              } key={job.id} job={ job } /> 
          })} 
    </ul>
  )
}

export default JobsList