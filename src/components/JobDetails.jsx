import React from "react";
import { useLoaderData } from "react-router-dom";

const JobDetails = () => {
  const details = useLoaderData();
  return (
    <div>
      <p>
        <b>Job id:</b>
        {details.id}
      </p>
      <p>
        <b>Job name:</b>
        {details.name}
      </p>
    </div>
  );
};

export default JobDetails;

//This is dynamic routing.
//1st we destructure the params
export const jobDetailLoader = async ({ params }) => {
  const { id } = params;
  const res = await fetch("http://localhost:5000/jobs/" + id);
  if (!res.ok) {
    throw Error("Job details doesn't exist");
  }
  return res.json();
};
