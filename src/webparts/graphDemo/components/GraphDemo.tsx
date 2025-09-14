import * as React from 'react';
//import styles from './GraphDemo.module.scss';
import type { IGraphDemoProps } from './IGraphDemoProps';
import MyGraphDemo from './GraphAPI';
//import { escape } from '@microsoft/sp-lodash-subset';

export default class GraphDemo extends React.Component<IGraphDemoProps, {}> {
  public render(): React.ReactElement<IGraphDemoProps> {
    return (
      <>
      <MyGraphDemo context={this.props.context} />
      </>
    );
  }
}
