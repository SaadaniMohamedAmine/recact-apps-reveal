import React, { type JSX } from "react";

type PrefaceTypes = {
  title: string;
  subTitle: string;
};

const Preface = ({ title, subTitle }: PrefaceTypes): JSX.Element => {
  return (
    <>
      <h1 data-testid="preface-title" className="title-font sm:text-4xl text-3xl mb-4 font-medium text-white dark:text-gray-100">
        {title}
      </h1>
      <p data-testid="preface-sub-title" className="my-5">{subTitle}</p>
      <hr className="text-gray-700 mb-5 dark:text-gray-600" />
    </>
)};

export default Preface;
