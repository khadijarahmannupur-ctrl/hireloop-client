import { requireRole } from '@/lib/core/session';
import React from 'react';

const JobSeekerLayout = async({children}) => {
    await requireRole('seeker');
    return (
        <div>
            {children}
        </div>
    );
};

export default JobSeekerLayout;