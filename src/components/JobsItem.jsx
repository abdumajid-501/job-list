function JobsItem({ job, setFilteredSkills   }) {
    const { title, company_name, create_time, image, isFeatured, isNew, skills, work_place, work_time } = job 

  const filteredFn = (skill) => {
    setFilteredSkills((prev) => {
      if (prev.includes(skill)) {
          return prev
      } else {
        return [...prev, skill]
      } 
      })
    }
  
  return (
    <li className={` bg-white rounded-[5px] flex flex-row py-8 px-10 shadow-card ${isFeatured ? "border-l-[5px] border-primary" : ""}`}>
          {/* image */}
      <img className="rounded-full mr-6" src={image} alt={title} width={88} height={88} />
          {/* info */}
      <div className="flex flex-col">
        <div className="flex items-center gap-4  mb-2.5">
          <h3 className="text-primary font-bold text-lg">{company_name}</h3>
          <div className="flex items-center gap-2 uppercase font-bold text-sm text-white tracking-[-0.11px]">
            {isNew && <span className="rounded-full bg-primary pt-1.75 pb-0.75 px-2">NEW!</span>}
            {isFeatured && <span className="rounded-full pt-1.75 pb-0.75 px-2 bg-secondary">FEATURED</span>}
          </div>
        </div>
        <h2 className="font-bold text-[22px] text-secondary mb-1.75 hover:text-primary cursor-pointer">{title}</h2>
        <div className="text-gray text-lg font-medium tracking-[0.14px] flex items-center gap-4">
          <span>day</span>
          <span className="bg-gray w-1 h-1 rounded-full"></span>
          <span>{ work_time }</span>
          <span className="bg-gray w-1 h-1 rounded-full"></span>
          <span>{ work_place }</span>
        </div>
      </div>

      {/* skills */}
      <ul className="flex items-center gap-4 ml-auto">
        {skills.map((s) => {
          return <li onClick={()=> filteredFn(s)} key={s} className="rounded-sm px-2 py-1.75 bg-primary-10 text-primary cursor-pointer font-bold tracking-[-0.12px] hover:bg-primary hover:text-white">{ s }</li>
        })}
      </ul>
    </li>
  )
}

export default JobsItem