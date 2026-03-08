import React, { use } from 'react'
import { useNavigate } from 'react-router';
import { useState } from 'react';
import { useUser } from '@clerk/clerk-react';
import { useCreateSession,useActiveSession,useMyRecentSessions} from '../hooks/useSessions';
import Navbar from '../components/Navbar.jsx';
import WelcomeSection from '../components/WelcomeSection.jsx';
import StatsCards from '../components/StatsCards.jsx';
import ActiveSessions from '../components/ActiveSessions.jsx';
import RecentSessions from '../components/RecentSession.jsx';
import CreateSessionModal from '../components/CreateSessionModal.jsx';
function DashboardPage() {
const navigate=useNavigate();
const {user}=useUser();
const [showCreateModel,setShowCreateModal]=useState(false); 
const [roomConfig,setRoomConfig]=useState({problem:"",difficulty:""});

const createSessionMutation =useCreateSession();
const {data:activeSessionData,isLoading:loadingActiveSession}=useActiveSession();
const {data:recentSessionsData,isLoading:loadingRecentSessions}=useMyRecentSessions();
const handleCreateRoom=()=>{
  if(!roomConfig.problem || !roomConfig.difficulty) return;

  createSessionMutation.mutate({
    problem:roomConfig.problem,
    difficulty:roomConfig.difficulty.toLowerCase(),
  },
  {
onSuccess:(data)=>{
  setShowCreateModal(false);
  navigate(`/session/${data.session._id}`);
},

}
)
}

const activeSession=activeSessionData?.sessions || [];
const recentSessions=recentSessionsData?.sessions || [];
const isUserInSession=(session)=>{
if(!user.id)return false;
return session.host?.clerkId===user.id || session.participant?.clerkId===user.id;

}
  return (
    <>
    <div className='min-h-screen bg-base-300'>
      <Navbar/>
      <WelcomeSection onCreateSession={()=>setShowCreateModal(true)}/>

        {/* Grid Layout */}
        <div className='container mx-auto px-6 pb-16'>
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
            <StatsCards
              activeSessionsCount={activeSession.length}  
              recentSessionsCount={recentSessions.length}
            />
            <ActiveSessions 
            sessions={activeSession}
            isLoading={loadingActiveSession}
            isUserInSession={isUserInSession}
            />
          </div>

<RecentSessions/>

        </div>
    </div>
    <CreateSessionModal
    isOpen={showCreateModel}
    onClose={()=>setShowCreateModal(false)}
    roomConfig={roomConfig}
    setRoomConfig={setRoomConfig}
    onCreate={handleCreateRoom}
    isCreating={createSessionMutation.isPending}
    />
    
    </>
  )
}

export default DashboardPage