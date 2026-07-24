import React from 'react';

export const Label = ({ children, required, color, className }: any) => (
  <label className={`block text-[15px] font-bold mb-1.5 ${color || 'text-gray-700'} ${className||''}`}>
    {children} {required && <span className="text-red-500">*</span>}
  </label>
);

export const FormInput = ({ className, ...props }: any) => (
  <input 
    {...props} 
    className={`w-full p-4 bg-white border border-gray-300 rounded-xl text-[16px] shadow-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all mb-4 font-normal font-['Kanit'] ${className||''}`} 
  />
);

export const FormTextarea = ({ className, ...props }: any) => (
  <textarea 
    {...props} 
    className={`w-full p-4 bg-white border border-gray-300 rounded-xl text-[16px] shadow-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all mb-2 font-normal font-['Kanit'] ${className||''}`} 
  />
);

export const CustomNativeSelect = (props: any) => (
  <select 
    {...props} 
    className={`w-full p-4 bg-white text-gray-900 border border-gray-300 rounded-xl text-[16px] shadow-sm focus:ring-2 focus:ring-blue-500 outline-none mb-4 appearance-none font-normal font-['Kanit'] ${props.className || ''}`} 
    style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'currentColor\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\' /%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '1.2em' }}
  >
    {props.children}
  </select>
);