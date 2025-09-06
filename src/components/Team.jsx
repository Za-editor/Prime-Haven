import React from 'react'
import team1 from "../assets/johnpowell.png"
import team2 from "../assets/thomaspowell.png"
import team3 from "../assets/Tomwilson.png"
import team4 from "../assets/samuelpalmer.png"


const teamData = [
    {
        id: 1,
        name: "John Powell",
        role: "Service Support",
        img: team1
    },
    {
        id: 2,
        name: "Thomas Powell",
        role: "Marketing",
        img: team2
    },
    {
        id: 3,
        name: "Tom Wilson",
        role: "Designer",
        img: team3
    },
    {
        id: 4,
        name: "Samuel Palmer",
        role: "Marketing",
        img: team4
    },
]
const Team = () => {
  return (
      <div className='container mx-auto py-[165px]'>
          <div className="text-center mb-[40px] ">
              <h1 className='text-[40px] text-brand font-medium'>Meet Our Team Of Experts</h1>
              <p className="">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Non, placeat.</p>
          </div>
          <div className='flex flex-col md:flex-row items-center gap-4 justify-between'>
              {teamData.map((team) => (
                  <div key={team.id}>
                      <img src={team.img} alt="" className='rounded-xl mb-[19px]' />
                      <p className="text-[21px] font-medium mb-[5px]">{team.name}</p>
                      <p className="text=[15px]">{ team.role}</p>
    </div>
))}
              </div>
    </div>
  )
}

export default Team