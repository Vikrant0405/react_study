import React from 'react'

import Card from './components/Card';

const App = () => {


const jobs = [
  {
    id: 1,
    brandLogo: "https://cdn.simpleicons.org/google",
    company: "Google",
    datePosted: "5 days ago",
    post: "Junior Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$35/hour",
    location: "Bangalore, India"
  },
  {
    id: 2,
    brandLogo: "https://cdn.simpleicons.org/microsoft",
    company: "Microsoft",
    datePosted: "1 week ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$32/hour",
    location: "Hyderabad, India"
  },
  {
    id: 3,
    brandLogo: "https://cdn.simpleicons.org/amazon",
    company: "Amazon",
    datePosted: "3 days ago",
    post: "Data Analyst",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$30/hour",
    location: "Mumbai, India"
  },
  {
    id: 4,
    brandLogo: "https://cdn.simpleicons.org/meta",
    company: "Meta",
    datePosted: "2 weeks ago",
    post: "React Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$38/hour",
    location: "Remote, India"
  },
  {
    id: 5,
    brandLogo: "https://cdn.simpleicons.org/apple",
    company: "Apple",
    datePosted: "10 days ago",
    post: "UI/UX Designer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$40/hour",
    location: "Bangalore, India"
  },
  {
    id: 6,
    brandLogo: "https://cdn.simpleicons.org/netflix",
    company: "Netflix",
    datePosted: "4 weeks ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$55/hour",
    location: "Remote, India"
  },
  {
    id: 7,
    brandLogo: "https://cdn.simpleicons.org/nvidia",
    company: "NVIDIA",
    datePosted: "6 days ago",
    post: "Python Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$36/hour",
    location: "Pune, India"
  },
  {
    id: 8,
    brandLogo: "https://cdn.simpleicons.org/adobe",
    company: "Adobe",
    datePosted: "2 days ago",
    post: "Data Scientist",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$42/hour",
    location: "Noida, India"
  },
  {
    id: 9,
    brandLogo: "https://cdn.simpleicons.org/ibm",
    company: "IBM",
    datePosted: "3 weeks ago",
    post: "Cloud Engineer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$28/hour",
    location: "Chennai, India"
  },
  {
    id: 10,
    brandLogo: "https://cdn.simpleicons.org/oracle",
    company: "Oracle",
    datePosted: "10 weeks ago",
    post: "Software Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$45/hour",
    location: "Mumbai, India"
  }
];

// export default jobs;

console.log(jobs);

  return (
    <div className='parent'>
      {jobs.map(function(elem,idx){

        return <div key={idx}> <Card company={elem.company} post={elem.post} logo={elem.brandLogo} date={elem.datePosted} 
        pay={elem.pay} location={elem.location} tag1={elem.tag1} tag2={elem.tag2}
       /></div>
      })}
     
    </div>
  )
}

export default App
