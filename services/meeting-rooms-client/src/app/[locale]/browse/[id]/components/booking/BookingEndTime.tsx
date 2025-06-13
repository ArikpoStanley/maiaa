'use client';

import { useState } from 'react';
import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react';
import { ChevronUpDownIcon } from '@/app/[locale]/(shared)/icons/ChevronUpDownIcon';
import { HOURLY_TIMES_FULL_DAY_24H } from '@/app/[locale]/(shared)/constants/schedule-times-24h.constant';
import { CheckIcon } from '@/app/[locale]/(shared)/icons/CheckIcon';
import { useMeetingRoomStore } from '../../../stores/useMeetingRoomStore';

interface BookingEndTimeProps {
  label?: string;
  defaultText: string;
}

export default function BookingEndTime({ label, defaultText }: BookingEndTimeProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const meetingRoom = useMeetingRoomStore(state => state.meetingRoom);

  return (
    <Listbox value={selected} onChange={setSelected}>
      {label && (
        <label className="text-label-xs text-placeholder duration-300 transform -translate-y-6 scale-75 top-6 z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-default peer-focus:font-medium rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">
          {label}
        </label>
      )}
      <div className="relative mt-2">
        <ListboxButton className="grid w-full cursor-pointer grid-cols-1 bg-white py-1.5 pr-1 text-left text-gray-900 outline-1 -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 sm:text-sm/6 border-0 border-b border-nebula-200 appearance-none focus:outline-none focus:ring-0 peer ">
          <span className="col-start-1 row-start-1 flex items-center gap-3 pr-6">
            <span className={`block truncate ${selected == null && 'text-placeholder'}`}>
              {selected ?? defaultText}
            </span>
          </span>
          <ChevronUpDownIcon
            aria-hidden="true"
            className="col-start-1 row-start-1 size-5 self-center justify-self-end text-slate-900 sm:size-5"
          />
        </ListboxButton>

        <ListboxOptions
          transition
          className="absolute z-10 mt-1 max-h-56 w-full overflow-auto rounded-xl bg-white py-4 text-base shadow-lg ring-1 ring-black/5 focus:outline-hidden data-leave:transition data-leave:duration-100 data-leave:ease-in data-closed:data-leave:opacity-0 sm:text-sm"
        >
          {meetingRoom?.pricingPlans.map((hr, index) => (
            <ListboxOption
              className={`${hr.reservationType == selected && 'bg-slate-100 font-medium'} px-4 cursor-pointer text-body-md tablet:text-body-sm group relative  py-2 text-strong select-none hover:bg-slate-100`}
              key={index}
              value={hr.reservationType}
            >
              <div> ({hr.reservationType})</div>

              {/* <span className="absolute inset-y-0 right-0 flex items-center pr-4 text-indigo-600 group-not-data-selected:hidden group-data-focus:text-white">
                <CheckIcon aria-hidden="true" className="size-5" />
              </span> */}
            </ListboxOption>
          ))}
        </ListboxOptions>
      </div>
    </Listbox>
  );
}
