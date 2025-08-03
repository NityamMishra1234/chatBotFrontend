import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchLeads, fetchLeadChats } from '../redux/slice/adminSlice.js';

const DashboardComponent = () => {
  const dispatch = useDispatch();
  const { leads, selectedChat, status } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(fetchLeads());
  }, [dispatch]);

  const handleLeadClick = (number) => {
    dispatch(fetchLeadChats(number));
  };

  return (
    <div className="flex flex-col md:flex-row p-4 gap-4 text-white">
      {/* Lead List */}
      <div className="w-full md:w-1/3 bg-gray-800 rounded-xl p-4 shadow-lg">
        <h2 className="text-lg font-bold mb-4">Leads</h2>
        {status === 'loading' ? (
          <p>Loading leads...</p>
        ) : (
          leads.map((lead) => (
            <div
              key={lead._id}
              onClick={() => handleLeadClick(lead.number)}
              className="p-3 mb-2 bg-gray-700 hover:bg-green-600 cursor-pointer rounded-lg"
            >
              <p className="font-semibold">{lead.name}</p>
              <p className="text-sm text-gray-300">{lead.number}</p>
            </div>
          ))
        )}
      </div>

      {/* Chat Area */}
      <div className="w-full md:w-2/3 bg-gray-900 rounded-xl p-4 shadow-lg">
        <h2 className="text-lg font-bold mb-4">Chat</h2>
       {selectedChat ? (
  <div className="space-y-2 max-h-[75vh] overflow-y-auto p-2">
    {selectedChat.messages.map((msg, idx) => {
      const isUser = msg.text?.startsWith("👋") || msg.text?.includes("1.") || msg.text?.includes("Ambitang") ? false : true;

      const isUnsupported = msg.text === "Unsupported message type";

      return (
        <div
          key={msg._id || idx}
          className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
        >
          <div className={`max-w-[75%] p-3 rounded-lg shadow-md text-sm
            ${isUser ? 'bg-green-600 text-white rounded-tr-none' : 'bg-gray-700 text-white rounded-tl-none'}
          `}>
            {isUnsupported ? (
              <span className="italic text-gray-300">⚠️ Unsupported message type</span>
            ) : (
              <p className="whitespace-pre-line">{msg.text}</p>
            )}
            <div className="text-[10px] mt-1 text-gray-300 text-right">
              {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        </div>
      );
    })}
  </div>
) : (
          <p className="text-gray-400">Click on a lead to view the chat</p>
        )}
      </div>
    </div>
  );
};

export default DashboardComponent;
