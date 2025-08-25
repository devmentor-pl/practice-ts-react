import React, { useState } from "react";

const BBCodeEditor: React.FC = () => {
  const [text, setText] = useState("");

  const parseBBCode = (text: string): React.ReactNode[] => {
    const elements: React.ReactNode[] = [];
    let unprocessedText = text;
    const regex = /\[b\](.*?)\[\/b\]|\[i\](.*?)\[\/i\]|\[u\](.*?)\[\/u\]|\[url=(.*?)\](.*?)\[\/url\]|\[img\](.*?)\[\/img\]/i;

    while (unprocessedText.length > 0) {
      const match = unprocessedText.match(regex);

      if (!match) {
        elements.push(unprocessedText);
        break;
      }

      const index = match.index || 0;
      if (index > 0) {
        elements.push(unprocessedText.slice(0, index));
      }

      if (match[1] !== undefined) elements.push(<strong key={elements.length}>{match[1]}</strong>);
      else if (match[2] !== undefined) elements.push(<em key={elements.length}>{match[2]}</em>);
      else if (match[3] !== undefined) elements.push(<u key={elements.length}>{match[3]}</u>);
      else if (match[4] !== undefined && match[5] !== undefined)
        elements.push(<a key={elements.length} href={match[4]} target="_blank">{match[5]}</a>);
      else if (match[6] !== undefined) elements.push(<img key={elements.length} src={match[6]} alt="" />);

      unprocessedText = unprocessedText.slice(index + match[0].length);
    }

    return elements;
  };

  return (
    <>
      <textarea value={text} onChange={(e) => setText(e.target.value)} />
      <div>{parseBBCode(text)}</div>
    </>
  );
};

export default BBCodeEditor;
