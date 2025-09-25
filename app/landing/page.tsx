"use client";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "@heroui/react";
import { FaAndroid } from "react-icons/fa6";
import { FaApple } from "react-icons/fa6";
import { FaFaceSmileBeam } from "react-icons/fa6";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerBody,
  DrawerFooter,
  useDisclosure,
} from "@heroui/react";
import Marquee from "react-fast-marquee";

const LandingScreen = () => {
  const emotion: { title: string; color: string }[] = [
    { title: "Happiness", color: "255, 8, 0, 1" },
    { title: "Sadness", color: "0, 127, 255" },
    { title: "Fear", color: "138, 43, 226" },
    { title: "Anger", color: "255, 79, 0" },
    { title: "Surprise", color: "253, 238, 0" },
    { title: "Disgust", color: "0, 255, 64" },
  ];
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();
  const { innerWidth: screenWidth, innerHeight: screenHeight } = window;
  const [selectEmotion, setSelectEmotion] = useState(emotion[0]);
  const nextEmotionIndex = useRef(0);

  console.log("selectEmotion", selectEmotion);
  useEffect(() => {
    const intervalId = setInterval(() => {
      console.log("REFRESH");

      if (nextEmotionIndex.current >= emotion.length) {
        nextEmotionIndex.current = 0;
      }

      setSelectEmotion(emotion[nextEmotionIndex.current]);

      nextEmotionIndex.current += 1;
    }, 10000); // Run every 1000 milliseconds (1 second)

    return () => clearInterval(intervalId); // Cleanup function
  }, []);

  const MarqueeItem = (props: any) => {
    const isSelect = props.title === selectEmotion.title;

    return (
      <div
        className={
          isSelect
            ? "bg-black flex p-2 ml-5 mr-5"
            : "bg-gray-200 flex p-2 ml-5 mr-5"
        }
        style={{
          borderRadius: 20,
          width: 100,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <span
          className="font-semibold justify-center"
          style={{ color: isSelect ? "white" : "black" }}
        >
          {props.title}
        </span>
      </div>
    );
  };

  return (
    <>
      <Drawer
        size="full"
        isOpen={isOpen}
        onClose={onClose}
        placement="bottom"
        onOpenChange={onOpenChange}
      >
        <DrawerContent>
          {(onClose) => (
            <>
              <DrawerHeader className="flex flex-col gap-10">
                How do you feel today ?
              </DrawerHeader>
              <DrawerBody className="flex">
                <p style={{ color: "black" }}>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Nullam pulvinar risus non risus hendrerit venenatis.
                  Pellentesque sit amet hendrerit risus, sed porttitor quam.
                </p>
              </DrawerBody>
              <DrawerFooter>
                <Button
                  onPress={onClose}
                  className="border-2 border-red-400 p-5"
                  style={{ borderRadius: 30, color: "red" }}
                >
                  Close
                </Button>
              </DrawerFooter>
            </>
          )}
        </DrawerContent>
      </Drawer>
      <div className="w-full h-full flex-col justify-between">
        <div
          className="flex z-40 w-full p-5  gap-2 flex-row backdrop-blur-xl lg:justify-end justify-center"
          style={{
            top: 0,
            position: "sticky",
            borderBottomWidth: 0.5,
            borderColor: "gray",
          }}
        >
          <div
            className="p-2 flex w-20"
            style={{
              background: "#FFFFFF",
              justifyContent: "center",
              alignItems: "center",
              borderRadius: 30,
              fontWeight: "bold",
            }}
            onClick={() => {
              console.log("Hello");
            }}
          >
            Contact
          </div>
          <div
            className="p-2 flex w-20"
            style={{
              background: "#FFFFFF",
              justifyContent: "center",
              alignItems: "center",
              borderRadius: 30,
              fontWeight: "bold",
            }}
            onClick={() => {
              console.log("Hello");
            }}
          >
            About
          </div>
          <div
            className="p-2 flex w-20"
            style={{
              background: "#FFFFFF",
              justifyContent: "center",
              alignItems: "center",
              borderRadius: 30,
              fontWeight: "bold",
            }}
            onClick={() => {
              console.log("Hello");
            }}
          >
            Signin
          </div>
          <div
            className="p-2 flex w-30 hover:bg-amber-800 focus:outline-2"
            style={{
              background: "black",
              justifyContent: "center",
              alignItems: "center",
              borderRadius: 30,
              color: "white",
              fontWeight: "bolder",
            }}
            onClick={() => {
              console.log("Hello");
            }}
          >
            Signup
          </div>
        </div>

        <div
          className={`flex bg-gray-50 xl:-mt-0.5 h-dvh `}
          style={{
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            className=" w-180 h-180"
            style={{
              background: `radial-gradient(circle at center, rgba(${selectEmotion.color}, 1) 0%, rgba(255, 0, 0, 0) 70%)`,
              opacity: 0.5,
              borderRadius: 100,
            }}
          ></div>
          <div
            className="flex w-5xl  flex-col lg:p-10 gap-10 absolute bg-transparent "
            style={{
              justifyContent: "center",
              alignItems: "center",
              height: 500,
              borderRadius: 30,
            }}
          >
            <span className="flex lg:text-5xl text-2xl font-bold">
              EXPLORE YOUR EMOTION
            </span>
            <span className="flex font-semibold">
              Let us know how do you feel today
            </span>

            <div
              className="w-200 flex bg-white/30 backdrop-blur-md"
              style={{
                borderRadius: 20,
              }}
            >
              <Marquee gradient={false} style={{ borderRadius: 20 }}>
                {emotion.map((item) => {
                  return <MarqueeItem title={item.title} />;
                })}
              </Marquee>
            </div>

            <Button
              startContent={<FaFaceSmileBeam />}
              style={{
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "black",
                padding: 10,
                borderRadius: 30,
                color: "white",
                position: "initial",
              }}
              onPress={onOpen}
            >
              Start survey
            </Button>
          </div>
        </div>
        <div
          className={`flex flex-col gap-10 h-dvh`}
          style={{
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div className="flex justify-center">
            <span className="flex lg:text-5xl text-2xl font-bold lg:pt-0 pt-0.5 justify-items-center place-content-center p-5">
              CHECKING YOUR EMOTION RATE
            </span>
          </div>
          <div className="flex justify-center">
            <span className="flex font-semibold">
              From your insight, give the advices
            </span>
          </div>
        </div>

        <div
          className={`flex flex-col gap-10 bg-gray-50 h-dvh`}
          style={{
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div className="flex justify-center">
            <span className="flex lg:text-5xl text-2xl font-bold p-5">
              DISCOVERY SOLUTION ON YOUR HAND
            </span>
          </div>
          <div className="flex justify-center">
            <span className="flex font-semibold">
              We announce our smart tracking app
            </span>
          </div>
          <div className="flex flex-row gap-5">
            <Button
              style={{
                backgroundColor: "black",
                color: "white",
                padding: 10,
                borderRadius: 30,
                fontWeight: "bold",
                justifyContent: "center",
                alignItems: "center",
              }}
              startContent={<FaAndroid />}
            >
              Google Play Store
            </Button>
            <Button
              style={{
                backgroundColor: "grey",
                color: "white",
                padding: 10,
                borderRadius: 30,
                fontWeight: "bold",
                justifyContent: "center",
                alignItems: "center",
              }}
              startContent={<FaApple />}
            >
              App Store
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default LandingScreen;
