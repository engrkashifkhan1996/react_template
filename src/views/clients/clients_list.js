import React from 'react';
import { Typography } from '@mui/material';
import PageContainer from 'src/components/container/PageContainer';
import DashboardCard from '../../components/shared/DashboardCard';


const SamplePage = () => {
  return (
    <PageContainer title="Client List" description="this is Sample page">

      <DashboardCard title="Client List">
        <Typography>Client List</Typography>

      </DashboardCard>
    </PageContainer>
  );
};

export default SamplePage;
