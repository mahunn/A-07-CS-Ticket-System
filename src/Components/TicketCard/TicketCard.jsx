import React, { use } from 'react';

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const TicketCard = ({ ticketPromise, incount, setInCount }) => {

    const tickets = use(ticketPromise);

    const card = (ticket) => {
        const asekina = incount.find(incnt => incnt === ticket['problem-title']);
        if (!asekina) {

            // for allert
            toast.success("In Progress!");

            // increasing in-progress
            const inprog = document.querySelector('#inprogress');
            const text = Number(inprog.innerText);
            inprog.innerText = (text + 1);

            // adding to task status
            const newincount = [...incount, ticket['problem-title']];
            setInCount(newincount);
            // console.log(newincount.length);

            const taskst = document.querySelector('#taskstatus');
            taskst.classList.add("hidden");

            const contask = document.querySelector('#containerstatus');
            const newdiv = document.createElement('div');
            newdiv.classList.add('font-semibold', 'p-2', 'rounded-[0.5rem]', 'shadow-lg', 'space-y-2');
            newdiv.innerHTML =
                `
              <h1 class='text-[1rem]'>${ticket['problem-title']}</h1>
              <button id="${ticket['problem-title']}" class='w-[100%] text-white border rounded-[0.5rem] py-1 bg-green-600'>Complete</button>
            `;
            contask.appendChild(newdiv);

            // adding event licener on complete button
            document.getElementById(ticket['problem-title']).addEventListener("click", function () {
                // for alert
                toast.success("Completed!");

                // decreasing in-progress
                const inprog = document.querySelector('#inprogress');
                const text = Number(inprog.innerText);
                inprog.innerText = (text - 1);

                // increasing resolved
                const resolve = document.querySelector('#resolved');
                const retext = Number(resolve.innerText);
                resolve.innerText = (retext + 1);

                // add to resolve task
                document.querySelector("#allclear").classList.remove("hidden");
                document.querySelector("#allclear").classList.add("block");
                const resol = document.querySelector('#resoll');
                resol.classList.add("hidden");

                const conresole = document.querySelector('#resolvecontainer');
                const newele = document.createElement('div');
                newele.classList.add('font-semibold', 'p-2', 'rounded-[0.5rem]', 'shadow-lg', 'space-y-2', 'border', 'border-green-100');
                newele.innerHTML = `
                            <h1 class='text-[1rem] p-1 rounded-[0.5rem]'>${ticket['problem-title']}</h1>
                            <div class='flex justify-between'>
                                <h5 class='text-[0.9rem]'>✅ Completed</h5>
                                <button onclick="event.target.parentNode.parentNode.remove();
                                            if (document.querySelector('#resolvecontainer').innerText === '') {
                                                const resol = document.querySelector('#resoll');
                                                resol.classList.remove('hidden');
                                                resol.classList.add('block');
                                            }" 
                                            class='text-[0.7rem] text-zinc-500 border border-zinc-200 rounded-[0.5rem] p-0.5'>Click to remove</button>
                            </div>
                        `;
                conresole.appendChild(newele);

                resol.classList.add("block");

                // removing ticket card
                const cards = document.getElementsByClassName("cards");
                let cardtitle = null;
                for (let i = 0; i < cards.length; i++) {
                    const titleElement = cards[i].querySelector("#title");
                    if (titleElement && titleElement.innerText === ticket['problem-title']) {
                        cardtitle = cards[i];
                        break;
                    }
                }
                // console.log(cardtitle);
                cardtitle.remove();


                // removing complete button
                // console.log(event.target);
                const btnn = event.target.parentNode;
                // console.log(btnn);
                btnn.remove();
                if (document.querySelector("#containerstatus").innerText === "") {
                    const st = document.querySelector("#taskstatus");
                    st.classList.remove("hidden");
                    st.classList.add("block");
                }

            });
        }
        else {
            toast.success("Already Added it in Task Status!");
        }
    }

    return (
        <div className='sm:w-[85%]'>
            <ToastContainer position="top-right" autoClose={3000} />
            {/* <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
                toastStyle={{ backgroundColor: '#16a34a', color: '#ffffff' }} // Tailwind green-600 & white
            /> */}
            <h3 className='text-[1.5rem] font-semibold mb-1'>Customer Tickets</h3>
            <div className='grid sm:grid-cols-2 gap-5'>
                {
                    tickets.map((ticket, index) => {
                        return (
                            <div onClick={() => card(ticket)} key={index} className='cards space-y-2 sm:space-y-1 p-2 rounded-[0.5rem] shadow-lg'>
                                <div className='sm:flex sm:justify-between sm:items-center space-y-2'>
                                    <h4 id='title' className='text-[1rem] font-semibold'>{ticket['problem-title']}</h4>
                                    <h6 className='text-[0.8rem] font-semibold'>{ticket['problem-type'] === 'Open' ?
                                        (<>
                                            <div className='w-15 px-1.5 py-0.5 rounded-[0.7rem] bg-[#B9F8CF] flex items-center gap-1'>
                                                <div className='w-3 h-3 rounded-[50%] bg-[#02A53B]'></div>
                                                <p className='text-[#0B5E06]'>Open</p>
                                            </div>
                                        </>)
                                        :
                                        (<>
                                            <div className='w-25 px-1.5 py-0.5 rounded-[0.7rem] bg-[#F8F3B9] flex items-center gap-1'>
                                                <div className='w-3 h-3 rounded-[50%] bg-[#FEBB0C]'></div>
                                                <p className='text-[#9C7700]'>In-Progress</p>
                                            </div>
                                        </>)
                                    }</h6>
                                </div>
                                <p className='text-[0.8rem] text-zinc-500'>{ticket['problem-description']}</p>
                                <div className='flex flex-col sm:flex-row sm:justify-between items-center text-[0.7rem]'>
                                    <div className='flex gap-3'>
                                        <p>{ticket["problem-id"]}</p>
                                        <p className={`font-bold ${ticket["problem-priority"] === 'HIGH PRIORITY' ? 'text-red-600' : ticket['problem-priority'] === 'LOW PRIORITY' ? 'text-green-600' : 'text-yellow-500'
                                            }`}> {ticket['problem-priority']} </p>
                                    </div>
                                    <div className='flex gap-3 items-center'>
                                        <p>{ticket["person-name"]}</p>
                                        <p><i class="text-[0.8rem] p-1 fa-regular fa-calendar"></i><span>{ticket["date"]}</span></p>
                                    </div>
                                </div>
                            </div>
                        );
                    })
                }
            </div>
        </div>
    );
};

export default TicketCard;