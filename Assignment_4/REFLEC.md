## Reflection Prompt

Include a short reflection addressing the following questions.

> **All reflection questions must be answered** to be eligible for full marks.

> Each response should be approximately **2 to 4 sentences** and should reference specific parts of your project where appropriate.

> **Honest reflections** about challenges, mistakes, or confusion are encouraged and **will not negatively impact your grade**.

1. Which hardware feature did you implement and why do you think it is useful in a sleep-tracking application?
2. Identify one area where your implementation could be optimized or refactored.
3. Explain how your implementation balances usability, simplicity, and technical limitations.
4. Discuss one limitation or weakness of your hardware feature and how it could affect user trust or accuracy.
5. Explain how your application handles permissions and hardware-related errors. What happens if permission is denied or the hardware feature is unavailable?
6. Choose one commit from your Git history that represents meaningful progress in this assignment. Include the commit message and explain what was implemented in that commit.

***ENTER YOUR RESPONSE TO THE REFLECTION PROMPT HERE***

1. Which hardware feature did you implement and why do you think it is useful in a sleep-tracking application?

I implemented a Bedtime Motion Check feature using the device's accelerometer through the `expo-sensors` library. The feature collects acceleration readings and classifies device movement as Low, Moderate, or High. Although it provides a snapshot of device movement before bedtime, its practical usefulness is limited because device movement does not necessarily represent the user's physical activity. The feature could serve as a starting point for developing more meaningful activity-based functionality in the future.

2. Identify one area where your implementation could be optimized or refactored.

One area that could be optimized is how the accelerometer data is stored and processed in use-accelerometer.ts. Currently, all sensor readings are stored in an array, and the average movement is calculated after sampling stops. Instead, I could maintain a running sum of movement deviations and a sample count during data collection. This would reduce memory usage and eliminate the need to iterate through all the collected samples at the end of each sampling session.

3. Explain how your implementation balances usability, simplicity, and technical limitations.

I designed the feature with a simple user interface that allows users to start and stop motion sampling with a single button. The application converts raw accelerometer readings into Low, Moderate, or High movement classifications, making the results easier to understand without requiring technical knowledge. To keep the implementation simple and minimize resource usage, sampling is limited to 10 seconds and stops when the user leaves the screen or minimizes the application. The application also clearly communicates that the collected data provides movement context rather than an accurate measurement of sleep quality.

4. Discuss one limitation or weakness of your hardware feature and how it could affect user trust or accuracy.

One limitation of this feature is that the accelerometer measures the movement of the device rather than the actual movement of the user. For example, if the phone is placed on a table while the user is physically active, the application may still report low movement intensity. This could affect accuracy and user trust if users interpret the result as a direct measurement of their activity or sleep quality. To avoid misleading users, the application clearly explains the purpose and limitations of the collected movement data.


5. Explain how your application handles permissions and hardware-related errors. What happens if permission is denied or the hardware feature is unavailable?

Before collecting motion data, my application checks whether it has the required permission and whether the accelerometer is available on the device. If the user denies permission or the sensor is unavailable, the application displays a message explaining the issue instead of crashing. I also made sure that sampling stops automatically when the user leaves the screen or minimizes the application to avoid unnecessary sensor usage.

6. Choose one commit from your Git history that represents meaningful progress in this assignment. Include the commit message and explain what was implemented in that commit.

Commit message: feat: implement SleepMotionScreen with accelerometer data sampling and display
I chose this commit because it brought the hardware functionality and user interface together. In this commit, I implemented the SleepMotionScreen, which allows users to start and stop motion sampling, view live accelerometer readings, and see the calculated movement intensity. This was an important milestone because it turned the accelerometer functionality into a feature that users could interact with directly within the Sleep Tracker application.