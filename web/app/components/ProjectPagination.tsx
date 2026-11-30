import React from "react";
import { _linkResolver } from "../sanity-api/utils";
import { ProjectData } from "../sanity-api/types";
import next from "next";
import Link from "next/link";

type Props = {
  input?: ProjectData | null;
};
const ProjectPagination = ({ input }: Props) => {
  return (
    <ul className='project-pagination '>
      {input?.prev && (
        <li>
          <Link href={_linkResolver(input.prev)}>
            <span className='title'>({input.prev.title})</span>
            <span>Previous</span>
          </Link>
        </li>
      )}
      {input?.next && (
        <li>
          <Link href={_linkResolver(input.next)}>
            <span className='title'>({input.next.title})</span>
            <span>Next</span>
          </Link>
        </li>
      )}
    </ul>
  );
};

export default ProjectPagination;
