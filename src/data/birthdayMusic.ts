export const birthdayMusic: Record<string, string> = {
  "urvish khanchi": "NDEWXnMRq3c",
  "raghav gupta": "o2DXt11SMNI",
  "prananjay aggarwal": "iNa1n6Gch7E",
  "vinay dhiman": "zgaCZOQCpp8",
  "cherag gupta": "mk3XycambgI",
  "shivam bhatia": "QlueTdEB34M",
  ansh: "5tTwFC7Nlks",
  "vinay singh": "D8rlcLH0pqk",
  "sawan gund": "spsOddMCLLY",
  arun: "a2GujJZfXpg",
  shruti: "Xs0Lxif1u9E",
  dhriti: "syFZfO_wfMQ",
};

export const getBirthdayMusic = (name: string): string => {
  const normalizedName = name.trim().toLowerCase().replace(/\s+/g, " ");
  return birthdayMusic[normalizedName] ?? birthdayMusic["urvish khanchi"];
};