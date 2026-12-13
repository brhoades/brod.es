import * as React from 'react';

const styles = require('../assets/less/block.less');

interface BlockProps {
  children: ((string | React.JSX.Element)[] | string | React.JSX.Element);
  header?: React.JSX.Element|string;
}

const Block = (props: BlockProps) => {
  const header = props.header && (
    <h1 className="block-header">{props.header}</h1>
  );

  return (
    <div className="block">
      <div className="block-wrapper">
        {header}
        {props.children}
      </div>
    </div>
  );
};

export default Block;
