import * as React from 'react';
import { MSGraphClientV3 } from '@microsoft/sp-http';

export default function MyGraphDemo(props: any) {
  const [userName, setUserName] = React.useState<string>("");

  React.useEffect(() => {
    props.context.msGraphClientFactory
      .getClient("3")
      .then((client: MSGraphClientV3) => {
        client.api('/me').get((error, response: any) => {
          if (!error) {
            setUserName(response.displayName);
          }
        });
      });
  }, []);

  return (
    <div>
      <h2>Welcome, {userName}</h2>
    </div>
  );
}