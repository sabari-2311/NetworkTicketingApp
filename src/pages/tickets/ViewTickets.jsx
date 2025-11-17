import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import TicketTable from '../../components/TicketTable';

export default function ViewTickets({ role }) {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    let url = '/tickets';
    if(role === 'CUSTOMER') url = '/tickets/own';
    if(role === 'ENGINEER') url = '/tickets/assigned';
    api.get(url).then(res => setTickets(res.data));
  }, [role]);

  return (
    <div className="container mx-auto mt-6 px-4">
      <h3 className="text-xl font-semibold mb-4">{role} Tickets</h3>
      <TicketTable tickets={tickets} />
    </div>
  );
}
