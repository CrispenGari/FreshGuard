import * as Network from "expo-network";
import React from "react";
export const useNetwork = () => {
  const [state, setState] = React.useState<Network.NetworkState>({
    isConnected: false,
    isInternetReachable: false,
    type: Network.NetworkStateType.UNKNOWN,
  });
  React.useEffect(() => {
    Network.getNetworkStateAsync().then((networkState) => {
      setState(networkState);
    });
    const subscription = Network.addNetworkStateListener(
      ({ type, isConnected, isInternetReachable }) => {
        setState({ type, isConnected, isInternetReachable });
      },
    );

    return () => {
      subscription.remove();
    };
  }, []);
  return state;
};
