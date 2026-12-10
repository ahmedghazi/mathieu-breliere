"use client";
import React, { useState, useRef, useEffect } from "react";
import { HOME_QUERY_RESULT } from "../sanity-api/types/sanity.types";
import Link from "next/link";
import { _linkResolver } from "../sanity-api/utils";
import Figure from "./ui/Figure";
import AsciiTree from "./ui/AsciiTree";
import MediaProject from "./MediaProject";
import ScrollerVirtual from "./ui/ScrollerVirtual";
import { useRouter } from "next/navigation";
type Props = {
  input: HOME_QUERY_RESULT;
};

const ContentHome = ({ input }: Props) => {
  const [index, setIndex] = useState<number>(0);
  // derived, not set in an effect: the first project is in the server HTML (LCP)
  // const current = input?.projects?.[index] ?? null;
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const _clearTimeout = () => {
    if (timeout.current) {
      clearTimeout(timeout.current);
      timeout.current = null;
    }
  };

  // clear any pending hover timer on unmount
  useEffect(() => _clearTimeout, []);

  // const _toggleIndex = (_index: number) => {
  //   if (_index !== index) {
  //     setIndex(index);
  //   } else {
  //     setIndex(_index);
  //   }
  // };
  // hover intent: only switch once the pointer rests on an item,
  // so sweeping quickly across the list doesn't change the slide
  const _onMove = (_index: number) => {
    _clearTimeout();
    if (_index === index) return;
    timeout.current = setTimeout(() => {
      timeout.current = null;
      setIndex(_index);
    }, 120);
  };
  // const _onClick = (_index: number) => {
  //   if (_index !== index) {
  //     setIndex(_index);
  //   } else {
  //     const item = input?.projects?.[_index];
  //     if (item) {
  //       router.push(_linkResolver(item));
  //     }
  //   }
  // };
  return (
    <div className='content--home'>
      <div className='media'>
        <ScrollerVirtual
          index={index}
          globalWheel
          globalTouch
          onIndexChange={(index) => setIndex(index)}>
          {input?.projects?.map((project, index) => (
            <MediaProject
              key={index}
              input={project}
              playerWithControls={true}
              priority
            />
          ))}
        </ScrollerVirtual>
      </div>

      <div className='txt'>
        <div className='spacer'></div>
        <div className='body'>
          <AsciiTree withBottom>
            <div className='list hide-sb' ref={ref}>
              <ul className=''>
                {input?.projects?.map((project, i) => (
                  <li key={i} data-index={index}>
                    <Link
                      // onMouseEnter={() => setIndex(i)}
                      onMouseMove={() => _onMove(i)}
                      onMouseLeave={_clearTimeout}
                      onFocus={() => setIndex(i)}
                      className={index === i ? "is-active" : ""}
                      // href='#'
                      href={_linkResolver(project)}
                      // onClick={() => _onClick(i)}
                    >
                      {project.title}
                    </Link>
                  </li>
                ))}
                {/* {input?.projects?.map((project, i) => (
                  <li key={i} data-index={index}>
                    <Link
                      onMouseEnter={() => setIndex(i)}
                      className={index === i ? "is-active" : ""}
                      href={_linkResolver(project)}>
                      {project.title}
                    </Link>
                  </li>
                ))} */}
              </ul>
            </div>
          </AsciiTree>
        </div>
      </div>
    </div>
  );
};

export default ContentHome;
