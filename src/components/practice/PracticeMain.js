import {
  Button,
  Typography,
  Radio,
  FormControl,
  FormControlLabel,
  RadioGroup,
  Modal,
  Box,
} from "@mui/material";
import Grid from '@mui/material/Grid2';
import React, { useState } from "react";
import { Options } from "../exam/Options";
import { Question } from "../exam/Question";
import { QuestionButtonFooter } from "../exam/QuestionButtonFooter";
import { useFullscreen } from "../sharables/useFullscreen";
import { FullscreenToggleButton } from "../sharables/FullscreenToggleButton";
import "../sharables/QuestionFullscreen.css";

export const PracticeMain = ({ currentQuestion, currentIndex, maxTimeInMinutes,
  selectedAnswer, handleAnswerChange, handleSave, handleSkip, handleFinished,timer,handleTimer }) => {
  // console.log('selectedAnswer', selectedAnswer)
  const { fullscreenRef, isFullscreen, toggleFullscreen } = useFullscreen();


  return (
    <div
      ref={fullscreenRef}
      className="question-fullscreen-shell practice-main-fullscreen"
    >
      <FullscreenToggleButton
        isFullscreen={isFullscreen}
        onClick={toggleFullscreen}
        className="practice-fullscreen-button"
      />
      <div className="question-fullscreen-content">
        <div>
          <Grid className="ims-src-components-practice-PracticeMain-js-0001"
            item
            size={{ xs: 12, md: 12, lg: 12, sm: 12 }}
          >
            <div className="ims-src-components-practice-PracticeMain-js-0002" >
              <Question
                handleTimer={handleTimer}
                timer={timer}
                currentQuestion={currentQuestion}
                currentIndex={currentIndex}
                maxTimeInMinutes={maxTimeInMinutes}
              />
              <Options
                currentQuestion={currentQuestion}
                handleAnswerChange={handleAnswerChange}
                selectedAnswer={selectedAnswer}
              />
              <Grid className="ims-src-components-practice-PracticeMain-js-0003"
                item
                size={{ xs: 12, md: 12, lg: 12, sm: 12 }}
                sx={{ mt: 2, mb: 4 }}>
                <Button
                  variant="contained"
                  color="success"
                  onClick={handleSave}
                  disabled={selectedAnswer == '' ? true : false}
                >
                  Save & Next
                </Button>
              </Grid>
            </div>
            <div className="ims-src-components-practice-PracticeMain-js-0004" >
              <QuestionButtonFooter
                handleSkip={handleSkip}
                handleFinished={handleFinished}
              />
            </div>
          </Grid>
        </div>
      </div>
    </div>
  );
};
const styles = {
  questionbox: {
    border: "3px solid #dedede",
    borderRadius: "5px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    marginTop: "30px"
  },
  footerbg: { backgroundColor: '#dedede' },
  questionpadding: {
    padding: "10px 30px 10px 30px",

  },
  center: {
    display: 'flex',
    justifyContent: 'center'
  }
};
