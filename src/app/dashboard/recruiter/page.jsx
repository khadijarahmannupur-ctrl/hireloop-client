"use client"
import { DashboardStats } from '@/components/Dashboard/dashboardStats';
import { useSession } from '@/lib/auth-client';
import { Briefcase, Persons, Thunderbolt, CircleCheck } from '@gravity-ui/icons';

const RecruiterDashboardPage = () => {
    const { data: session, isPending } = useSession();
    if (isPending) {
        <h2>Loading...</h2>
    }
    const user = session?.user;
    // console.log(session)\
    const recruiterStats = [
        { title: "Total Job Posts", value: "48", icon: Briefcase },
        { title: "Total Applicants", value: "1,284", icon: Persons },
        { title: "Active Jobs", value: "18", icon: Thunderbolt },
        { title: "Jobs Closed", value: "32", icon: CircleCheck },
    ];
    return (
        <div>
            <h2 className='text-2xl p-4'>Welcome Back <span className='font-bold text-4xl'>{user?.name}</span></h2>
            <DashboardStats statsData={recruiterStats}></DashboardStats>
        </div>
    );
};

export default RecruiterDashboardPage;