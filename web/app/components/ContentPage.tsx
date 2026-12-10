"use client";
import React from "react";
import clsx from "clsx";
import { Page, PAGE_QUERY_RESULT } from "../sanity-api/types/sanity.types";
import { PortableText } from "next-sanity";
import { stegaClean } from "@sanity/client/stega";
import portableTextComponents from "../sanity-api/portableTextComponents";

type Props = {
  input: PAGE_QUERY_RESULT;
};
const ContentPage = ({ input }: Props) => {
  return (
    <div className={clsx("content--page ")}>
      <div className='text'>
        <PortableText
          value={stegaClean(input?.text || [])}
          components={portableTextComponents}
        />
      </div>
    </div>
  );
};

export default ContentPage;
