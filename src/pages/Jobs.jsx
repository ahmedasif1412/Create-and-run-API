import React from "react";
import { Link, useLoaderData } from "react-router-dom";

const Jobs = () => {
  const jobData = useLoaderData();
  return (
    <div>
      {jobData.map((job) => {
        return (
          <Link to={job.id.toString()} key={job.id}>
            <h3>{job.id}</h3>
            <p>{job.name}</p>
          </Link>
        );
      })}
    </div>
  );
};

export default Jobs;

export const JobsLoader = async () => {
  const res = await fetch("http://localhost:5000/jobs");
  return res.json();
};
