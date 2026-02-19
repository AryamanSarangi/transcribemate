import { useState } from 'react';
import styles from './app.module.css';
import 'regenerator-runtime/runtime';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import useClipboard from "react-use-clipboard";
import { BiSolidCopyAlt } from "react-icons/bi";
import { BsFillMicFill } from "react-icons/bs";
import { BsFillMicMuteFill } from "react-icons/bs";
import { SiConvertio } from "react-icons/si";
import { saveAs } from 'file-saver'; // for downloading
import jsPDF from 'jspdf'; // for PDF generation

const App = () => {
  const [copyTxt, setCopyTxt] = useState('');
  const [isCopied, setCopied] = useClipboard(copyTxt);
  const [isEditing, setIsEditing] = useState(false);
  const [editableTranscript, setEditableTranscript] = useState('');

  const startListening = () => SpeechRecognition.startListening({ continuous: true, language: 'en-In' });
  const stopListening = () => {
    SpeechRecognition.stopListening();
    setEditableTranscript(transcript);
    setIsEditing(true);
  };

  const { transcript, browserSupportsSpeechRecognition } = useSpeechRecognition();

  if (!browserSupportsSpeechRecognition) {
    return alert('Browser does not support speech recognition.');
  }

  // Function to convert text to Word
  const downloadAsWord = () => {
    const blob = new Blob([editableTranscript], { type: 'application/msword' });
    saveAs(blob, 'transcription.doc');
  };

  // Function to convert text to PDF
  const downloadAsPDF = () => {
    const pdf = new jsPDF();
    const lines = pdf.splitTextToSize(editableTranscript, 180); // Adjust width as needed
    pdf.text(10, 10, lines); // Adjust position and formatting as needed
    pdf.save('transcription.pdf');
  };

  return (
    <>
      <div className={styles.container}>
        <h1>TRANSCRIBE MATE<SiConvertio className={styles.headIcon} /></h1>
        <p>Note: To copy written text, firstly click once on the white board after clicking Stop button.</p>
        {isEditing ? (
          <textarea
            className={styles.mainContent}
            value={editableTranscript}
            onChange={(e) => setEditableTranscript(e.target.value)}
          />
        ) : (
          <div className={styles.mainContent} onClick={() => setCopyTxt(transcript)}>
            {transcript}
          </div>
        )}
        <div className={styles.btn}>
          <button onClick={startListening}><BsFillMicFill />Start</button>
          <button onClick={stopListening}><BsFillMicMuteFill />Stop</button>
          <button onClick={setCopied}>
            <BiSolidCopyAlt />{isCopied ? " Copied" : " Copy to clipboard"}
          </button>
          <button onClick={downloadAsWord}>
            Download as Word
          </button>
          <button onClick={downloadAsPDF}>
            Download as PDF
          </button>
        </div>
      </div>
    </>
  );
};

export default App;
