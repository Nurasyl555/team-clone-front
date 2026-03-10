import { createBrowserRouter } from 'react-router';
import AuthScreen from './components/AuthScreen';
import MainLayout from './components/MainLayout';
import WelcomeScreen from './components/WelcomeScreen';
import ChannelView from './components/ChannelView';
import TeamSettings from './components/TeamSettings';
import AssignmentsView from './components/AssignmentsView';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: AuthScreen,
  },
  {
    path: '/app',
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: WelcomeScreen,
      },
      {
        path: 'channel/:teamId/:channelId',
        Component: ChannelView,
      },
      {
        path: 'assignments/:teamId',
        Component: AssignmentsView,
      },
      {
        path: 'team/:teamId/settings',
        Component: TeamSettings,
      },
    ],
  },
]);
