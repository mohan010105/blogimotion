import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

interface TypewriterTextProps {
  lines: string[];
  className?: string;
}

const TypewriterText = ({ lines, className = "" }: TypewriterTextProps) => {
  const [currentLine, setCurrentLine] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const fullText = lines[currentLine];
      
      if (isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length - 1));
      } else {
        setCurrentText(fullText.substring(0, currentText.length + 1));
      }

      if (!isDeleting && currentText === fullText) {
        setTimeout(() => setIsDeleting(true), 1000);
      } else if (isDeleting && currentText === '') {
        setIsDeleting(false);
        setCurrentLine((prev) => (prev + 1) % lines.length);
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentLine, lines]);

  return (
    <div className={`${className}`}>
      {lines.map((line, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ 
            opacity: index <= currentLine ? 1 : 0,
            y: index <= currentLine ? 0 : 20 
          }}
          transition={{ delay: index * 0.5 }}
          className="min-h-[1.5em]"
        >
          {index === currentLine ? (
            <>
              {currentText}
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="inline-block w-0.5 h-5 bg-white ml-1"
              />
            </>
          ) : index < currentLine ? (
            line
          ) : null}
        </motion.div>
      ))}
    </div>
  );
};

export default TypewriterText;