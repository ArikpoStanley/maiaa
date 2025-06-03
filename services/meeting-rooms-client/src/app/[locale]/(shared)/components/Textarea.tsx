import classNames from 'classnames';
import React, { ChangeEvent, InputHTMLAttributes, useRef } from 'react';
import { ErrorMessage } from './ErrorMessage';
import { HintMessage } from './HintMessage';

interface IProps extends InputHTMLAttributes<HTMLTextAreaElement> {
  errorMessage?: string;
  label?: string;
  hintMessage?: string;
}

const Textarea = ({ id, errorMessage, label, hintMessage, onChange, ...rest }: IProps) => {
  const filterInput = (event: ChangeEvent<HTMLTextAreaElement>) => {
    const sanitizedValue = event.target.value.replace(/[^\x20-\x7E]/g, '');
  };

  return (
    <div>
      {label && (
        <label
          htmlFor={id}
          className={classNames('', {
            '!text-error': errorMessage
          })}
        >
          {label}
        </label>
      )}
      <textarea
        className="rounded-sm border border-slate-200 h-[140px] placeholder:text-placeholder text-body-sm font-normal w-full appearance-none focus:outline-none focus:ring-0 focus:border-nebula focus:placeholder:text-nebula resize-none"
        {...rest}
      ></textarea>
      {errorMessage && <ErrorMessage msg={errorMessage} />}
      {hintMessage && <HintMessage msg={hintMessage} />}
    </div>
  );
};

export default Textarea;
