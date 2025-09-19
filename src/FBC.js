import React, { useState } from 'react';

export default function FBC(props) {
  let [state, changeState] = useState("Initial state");

  return (
    <div>
      <p>I am a function based component {props.topis}</p>
    </div>
  );
}