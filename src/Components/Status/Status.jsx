import React from 'react';

const Status = () => {

    return (
        <div className='sm:w-[30%] space-y-5'>
            <div className=' p-2 pt-0 rounded-[0.5rem] shadow-lg'>
                <h1 className='text-[1.5rem] font-semibold pb-1'>Task Status</h1>
                <p id='taskstatus' className='text-[0.8rem] text-zinc-500 pt-2.5'>Select a ticket to add to Task Status</p>
                <div id='containerstatus' className='space-y-3'></div>
            </div>
            <div id='allclear' className='p-2 pt-0 rounded-[0.5rem] shadow-lg hidden'>
                <h1 className='text-[1.5rem] font-semibold pb-2'>Resolved Task</h1>
                <p id='resoll' className='text-[0.8rem] text-zinc-500'>All resolved task done.</p>
                <div id='resolvecontainer' className='space-y-3'></div>
            </div>
        </div>
    );
};

export default Status;