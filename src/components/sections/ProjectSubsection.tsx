import * as React from 'react';
import { FaGithub } from 'react-icons/fa';
import { GoGlobe } from 'react-icons/go';

const styles = require('../../assets/less/sections.less');

interface ProjectSubsectionPropType {
  children: (string | React.JSX.Element)[] | React.JSX.Element;
  github?: string;
  status?: string;
  tags?: string[];
  title: string | React.JSX.Element;
  website?: string;
}

export default (props: ProjectSubsectionPropType) => (
  <div className="subsection">
    <div className="title">
      <div className="title-group">
        <h2>{props.title}</h2>
        {props.github && <a href={props.github} title="GitHub Repository"><FaGithub /></a>}
        {props.website && <a href={props.website} title="Visit Application"><GoGlobe /></a>}
      </div>
    </div>
    {props.tags && <div className="subsection-tags">{props.tags.map(e => (<div key={e}>{e}</div>))}</div>}
    <div>
    {props.children}
    </div>
  </div>
);
