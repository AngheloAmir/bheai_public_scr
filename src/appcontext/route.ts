import { create } from 'zustand';
import { createSelectors } from './_selector';

//recording means mimic / speech sahdowing feature
export type ROUTES = '/home' | '/chat' | '/listening' | '/speech' | '/recording' | '/mockcall' | '/learning';

interface RouteInterface {
    route:     ROUTES;
    setRoute: (route: ROUTES) => void;
}

const routeState = create<RouteInterface>()((set) => ({
    //route: '/home',
    route: '/recording',
    setRoute(route) {
        set(() => ({ route }));
    },
}));
const useRouteState = createSelectors(routeState);
export default useRouteState;
