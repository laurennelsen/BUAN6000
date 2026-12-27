var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "frontmatter-3",
  "level": "1",
  "url": "frontmatter-3.html",
  "type": "Acknowledgements",
  "number": "",
  "title": "Acknowledgements",
  "body": " These notes were created using slides made by Dr. Mona Jabbari, Assistant Professor of Business Analytics and Supply Chain Management at UCCS.  "
},
{
  "id": "front-colophon",
  "level": "1",
  "url": "front-colophon.html",
  "type": "Colophon",
  "number": "",
  "title": "Colophon",
  "body": ""
},
{
  "id": "sec-chapter2",
  "level": "1",
  "url": "sec-chapter2.html",
  "type": "Section",
  "number": "",
  "title": "Chapter 2:  Describing the Distribution of a Variable",
  "body": " Chapter 2: Describing the Distribution of a Variable   Our goal is to present data in a form that makes sense to people. Tools that are used to do this include:   Graphs: bar charts, pie charts, histograms, scatter charts, and time series graphs    Numerical summary measures: counts, percentages, averages, and measures of volatility    Tables of summary measures: totals, averages, and counts, grouped by categories       Importance of data Visualization   A picture is worth a thousand words    Research shows that the human brain can process visual images much faster than rows of numbers and text        Visual objects have more common (universal) meanings:     In airports, many signs have symbols instead of words       Data visualizations can be an effective way of conveying your ideas       There are four necessary steps in data analysis:     Recognize a problem that needs to be solved.    Gather data to help understand and then solve the problem.    Analyze the data using the tools you will learn. (The analysis can sometimes repeat steps.)    Act on this analysis by changing policies, undertaking initiatives, publishing reports, and so on.       Definitions    A population includes all of the entities of interest in a study (people, households, machines, etc.).  Examples:   All potential voters in a presidential election    All Netflix subscribers    All invoices submitted for Medicare reimbursement by nursing homes     A sample is a subset of the population, often randomly chosen, and preferably representative of the population as a whole.      A data set is usually a rectangular array of data, with variables in columns and observations in rows.  A variable (or field or attribute ) is a characteristic of members of a population, such as height, gender, or salary.  An observation (or case or record ) is a list of all variable values for a single member of a population.     Survey Data   The dataset linked below shows a few of the 30 responses from a questionnaire concerning certain environmental policies.     Variables include age, gender, state, number of children, salary, and opinion.     Include a row that lists variable names    Include a column that shows the index of the observation.       [insert solution file...]         A variable is numeric (or quantitative ) if meaningful arithmetic can be performed on it.    Otherwise, the variable is categorial (or qualitative ).        Data Types   A variable is numeric if meaningful arithmetic can be performed on it. A variable is categorical if descriptive terms, i.e. categories, are used to describe data.  There is also a third data type, a date variable.   Excel stores dates as numbers, but dates are treated differently from typical numbers.     A categorical variable is ordinal if there is a natural ordering of its possible values. If there is no natural ordering, it is nominal .     Numeric or Categorical   Decide if the variable is numeric or categorical.     Age (in years)      numeric      categorical        Zip code      numeric      categorical        State      numeric      categorical        Salary      numeric      categorical        Ordinal or Nominal   The variables below are all categorical. Decide if each of these categorical variables is ordinal or nominal.     the types of vehicles driven by people in an organization      ordinal      nominal        the letter grade earned in a course      ordinal      nominal        marital status      ordinal      nominal        responses to a survey asking how satisfied customers were on a scale to not satisfied to very satisfied       ordinal      nominal         Categorical variables can be coded numerically. A dummy variable is a 0-1 coded variable for a specific category.   It is coded as 1 for all observations in that category, and 0 for all observations not in that category.     A binned (or discretized ) variable corresponds to a numerical variable that has been categorized into discrete categories. (These categories are usually called bins .)         A numeric variable is discrete if it results from a count, such as the number of children.     Continuous variables are based on measured observations and can take on any (possibly positive) real number. (Examples of continous variables are things like weight, height, and salary.)        Continuous variables   Which of the following are continuous values?      number of children someone has      salary      distance from work to home      number of vehicles owned      age      height       Discrete variables   Which of the following are discrete values?      number of iPads sold      number of light bulbs that burned for more than 1000 hours in a quality control program      weight      time      distance      number of hours a light bulb burned before going out      Datasets can also be categorized as cross-sectional or time series:        Cross-sectional data are data on a cross-section of a population at a distinct point in time.     Time series data are data collected over time. (See the example of quarterly revenues below.)     Quarter  Revenue    Q1-2025     Q2-2025     Q3-2025     Q3-2025             Summarizing Categorical Variables   There are only a few possibilites for describing a categorical variable, all based on counting:   Count the number of categories.    Give the categories names.    Count the number of observations in each category. (The resulting counts can be reported as raw counts or as percentages of totals.)   Once you have the counts, you can display them graphically, usually in a column chart (or potentially something like a pie chart).          Supermarket Sales   The file Supermarket Transactions.xlsx contains over 14,000 transactions made by supermarket customers over a period of approximately two years.     We want to summarize categorical variables in a large dataset like this and create tables and charts like the ones shown in the image below.       Most of the variables in this dataset are categorical. Purchase Date is a date variable, and Children, Units Sold, and Revenue are all numerical. Transaction and Customer ID are only used to identify. All of the other variables are categorical.         Summarizing Numerical Variables  Throughout this discussion of numeric summary measures, we will focus on a Salary variable in the file below.     Using this dataset, we will discuss the following:   Measures of Central Tendency    Minimum, Maximum, Percentiles, and Quartiles    Measures of Variability    Empirical Rules for Interpreting Standard Deviation    Measures of Shape    Numerical Summary Measures in the Status Bar       The mean ( or ) is the most common measure of central tendency and is calculated by summing all the data points and dividing by the size of the data set.     The mean is the sum of the data items divided by the number of items: where represents the sum of all the data items and represents the numbef of items.     The mean of a sample is symbolized by .    The mean of an entire population is symbolized by .        Mean\/Average Salary   Find the mean (or average) salary in the dataset below.              The median is the value in the data set for which half of the observations are higher and half are lower.     To find the median of a group of data items without using Excel,   Arrange the data items in order, from smallest to largest.    If the number of data items is odd, the median is the data item in the middle of the list.    If the number of data items is even, the median is the mean of the two middle data items.         The mode is the data value that occurs most often in a data set. If more than one data value has the highest frequency, then each of these data values is a mode. If there is no data value that occurs most often, then the data set has no mode.  (In many cases where a variable is essentially continuous, the mode might not be very interesting. However, sometimes it may reveal interesting information about our dataset.)     Baseball Salaries   The file Baseball Salaries.xlsx contains data on 841 Major League Baseball (MLB) players in the 2022 season.     There are four variables: the player’s team, name, position, and salary.   Objective: To learn how salaries are distributed across all 2022 MLB players.    [insert solutions...]     Percentiles and Quartiles   If of the items in a distribution are less than a particular data item, we say that the data item is in the th percentile of the distribution.   Quartiles are commonly encountered percentiles. Quartiles divide data sets into four equal parts.    Quartiles Example powered by Desmos    The first, second, and third quartiles in a data set are the values for the th, th, and th percentiles, respectively. They are denoted by , , and .  Note: By definition, the second quartile (50th percentile) is equal to the median.       Measures of Variability      The range is the maximimum value minus the minimum value.    The interquartile range (IQR) is .   The IQR is the range of the middle of the data.    It is less sensitive to extreme values than the range.       The variance is approximately the average of the squared deviations from the mean.    The sample variance is denoted by , and the population variance by .             In Excel, use VAR.S to obtain the sample variance and VAR.P to obtain the population variance.    A funcamental problem with variance is that it is in squared units. (For example, if our variable is , then variance would be in .)       The square root of the variance is the standard deviation , which is the square root of the variance.   The sample standard deviation , denoted by , is the square root of the sample variance.    The population standard deviation , denoted by , is the square root of the population variance.    In Excel, use STDEV.S to find and use STDEV.P to find .             Skewness occurs when there is a lack of symmetry.   A variable can be skewed to the right (or positively skewed ) because of some really large values (e.g., really large baseball salaries)    Or it can be skewed to the left (or negatively skewed ) because of some really small values (e.g. temperature lows in Antarctica).    In Excel, a measure of skewness can be calculated with the SKEW function.        Left-skewed       Symmetric       Right-skewed        How are the mean and median related to each other in each of the following frequency distribution shapes?     symmetric    the mean and median are approximately equal      left-skewed    the median is greater than the mean; potential low outliers pull the mean left      right-skewed    the median is less than the mean; potential high outliers pull the mean right      Statisticians generally use the median instead of the mean when reporting income. Why do you think this is?     The Empirical Rule  The Empirical Rule says that if a distribution follows a bell-shaped, symmetric curve centered around the mean, then we should expect:   approximately of the data to fall within one standard deviation of the mean,    approximately of the data to fall within two standard deviations of the mean, and    approximately of the data to fall within three standard deviations of the mean.       The Empirical Rule (Made in GeoGebra by Kady Schneiter)  Link to GeoGebra:       Normal Distribution visualizing standard deviations   Link to Desmos      Empirical Rule     Empirical Rule     Empirical Rule      Charts for Numeric Variables  There are many graphical ways to indicate the distribution of a numerical variable.   For cross-sectional variables:   Histograms     Box plots (also called box-and-whisker plots)        For time series variables:   Time series graphs           A histogram is a chart for showing the distribution of a numerical variable.   It is based on binning the variable that is, dividing it up into discrete categories.    It is a column chart of the counts in the various categories.    A histogram is great for showing the shape of a distribution whether the distribution is symetric or skewed in one direction.       Numerous tools have been developed for creating histograms quickly and easily. For Excel users, these include the following:   Histogram chart in the Statistics Chart group    Histogram tool in the Analysis ToolPak       Histogram of 2022 Baseball Salaries  Create a histogram for Salary in the Excel file below using the histogram chart type on the Insert ribbon.     How is the distribution of baseball salaries skewed?    We should get a histogram that looks like the one below. This shows that the baseball salaries are heavily skewed to the right.         A box plot (or box-and-whisker plot) is an alternative type of chart for showing the distribution of a numeric variable.    Side-by-side box plots are very useful for comparing distributions.  Box plots and histograms are complementary ways of displaying the distribution of a numeric variable.  As with histograms, box plots are big picture charts.   Average Rents Boxplot   The Excel file below includes average rent prices in a number of places in Colorado in quarter 3 of 2015. Create a box-and-whisker plot for the average rent prices and identify any outliers.           The only outlier is the value that is approximately , which is the average rent for Boulder\/Broomfield.  Looking at the chart, we can see that:                   The bars \/ whiskers go up\/down to the biggest\/smallest data values that are NOT outliers.  The mean is shown in the middle of the box . (It might be hard to see the label.) Here, the mean is approximately .  Since the mean is bigger than the median, this is right-skewed .     Box Plot of 2022 Baseball Salaries  Let's use the 2022 baseball salaries Excel file again:     To create a box plot of the 2018 baseball salaries in Excel, follow these steps:   select the entire Salary column    click the histogram chart type on the Insert ribbon    select the Box and Whisker chart.     Once you've created the chart, use this chart to decide how the distribution is skewed.   The chart should look like this:      The mean is much larger than the median, and so this distribution is right-skewed. (This is the same conclusion we came to from the histogram of this variable.)    There are many outliers on the high side.    There is virtually no whisker extending from the low side of the box.        "
},
{
  "id": "def-population-samples",
  "level": "2",
  "url": "sec-chapter2.html#def-population-samples",
  "type": "Definition",
  "number": "1",
  "title": "",
  "body": "  A population includes all of the entities of interest in a study (people, households, machines, etc.).  Examples:   All potential voters in a presidential election    All Netflix subscribers    All invoices submitted for Medicare reimbursement by nursing homes     A sample is a subset of the population, often randomly chosen, and preferably representative of the population as a whole.   "
},
{
  "id": "def-datasets-variables-observations",
  "level": "2",
  "url": "sec-chapter2.html#def-datasets-variables-observations",
  "type": "Definition",
  "number": "2",
  "title": "",
  "body": "  A data set is usually a rectangular array of data, with variables in columns and observations in rows.  A variable (or field or attribute ) is a characteristic of members of a population, such as height, gender, or salary.  An observation (or case or record ) is a list of all variable values for a single member of a population.   "
},
{
  "id": "subsec-definitions-4",
  "level": "2",
  "url": "sec-chapter2.html#subsec-definitions-4",
  "type": "Example",
  "number": "3",
  "title": "Survey Data.",
  "body": " Survey Data   The dataset linked below shows a few of the 30 responses from a questionnaire concerning certain environmental policies.     Variables include age, gender, state, number of children, salary, and opinion.     Include a row that lists variable names    Include a column that shows the index of the observation.       [insert solution file...]   "
},
{
  "id": "def-data-types",
  "level": "2",
  "url": "sec-chapter2.html#def-data-types",
  "type": "Definition",
  "number": "4",
  "title": "",
  "body": "     A variable is numeric (or quantitative ) if meaningful arithmetic can be performed on it.    Otherwise, the variable is categorial (or qualitative ).      "
},
{
  "id": "def-data-types-numeric",
  "level": "2",
  "url": "sec-chapter2.html#def-data-types-numeric",
  "type": "Definition",
  "number": "5",
  "title": "Data Types.",
  "body": " Data Types   A variable is numeric if meaningful arithmetic can be performed on it. A variable is categorical if descriptive terms, i.e. categories, are used to describe data.  There is also a third data type, a date variable.   Excel stores dates as numbers, but dates are treated differently from typical numbers.     A categorical variable is ordinal if there is a natural ordering of its possible values. If there is no natural ordering, it is nominal .   "
},
{
  "id": "subsec-definitions-7",
  "level": "2",
  "url": "sec-chapter2.html#subsec-definitions-7",
  "type": "Example",
  "number": "6",
  "title": "Numeric or Categorical.",
  "body": " Numeric or Categorical   Decide if the variable is numeric or categorical.     Age (in years)      numeric      categorical        Zip code      numeric      categorical        State      numeric      categorical        Salary      numeric      categorical      "
},
{
  "id": "subsec-definitions-8",
  "level": "2",
  "url": "sec-chapter2.html#subsec-definitions-8",
  "type": "Example",
  "number": "7",
  "title": "Ordinal or Nominal.",
  "body": " Ordinal or Nominal   The variables below are all categorical. Decide if each of these categorical variables is ordinal or nominal.     the types of vehicles driven by people in an organization      ordinal      nominal        the letter grade earned in a course      ordinal      nominal        marital status      ordinal      nominal        responses to a survey asking how satisfied customers were on a scale to not satisfied to very satisfied       ordinal      nominal      "
},
{
  "id": "def-dummy-binned",
  "level": "2",
  "url": "sec-chapter2.html#def-dummy-binned",
  "type": "Definition",
  "number": "8",
  "title": "",
  "body": "  Categorical variables can be coded numerically. A dummy variable is a 0-1 coded variable for a specific category.   It is coded as 1 for all observations in that category, and 0 for all observations not in that category.     A binned (or discretized ) variable corresponds to a numerical variable that has been categorized into discrete categories. (These categories are usually called bins .)   "
},
{
  "id": "def-discrete-continuous",
  "level": "2",
  "url": "sec-chapter2.html#def-discrete-continuous",
  "type": "Definition",
  "number": "9",
  "title": "",
  "body": "     A numeric variable is discrete if it results from a count, such as the number of children.     Continuous variables are based on measured observations and can take on any (possibly positive) real number. (Examples of continous variables are things like weight, height, and salary.)      "
},
{
  "id": "subsec-definitions-11",
  "level": "2",
  "url": "sec-chapter2.html#subsec-definitions-11",
  "type": "Example",
  "number": "10",
  "title": "Continuous variables.",
  "body": " Continuous variables   Which of the following are continuous values?      number of children someone has      salary      distance from work to home      number of vehicles owned      age      height     "
},
{
  "id": "subsec-definitions-12",
  "level": "2",
  "url": "sec-chapter2.html#subsec-definitions-12",
  "type": "Example",
  "number": "11",
  "title": "Discrete variables.",
  "body": " Discrete variables   Which of the following are discrete values?      number of iPads sold      number of light bulbs that burned for more than 1000 hours in a quality control program      weight      time      distance      number of hours a light bulb burned before going out     "
},
{
  "id": "def-cross-sectional-time-series",
  "level": "2",
  "url": "sec-chapter2.html#def-cross-sectional-time-series",
  "type": "Definition",
  "number": "12",
  "title": "",
  "body": "      Cross-sectional data are data on a cross-section of a population at a distinct point in time.     Time series data are data collected over time. (See the example of quarterly revenues below.)     Quarter  Revenue    Q1-2025     Q2-2025     Q3-2025     Q3-2025          "
},
{
  "id": "subsec-summarizing-categorical-3",
  "level": "2",
  "url": "sec-chapter2.html#subsec-summarizing-categorical-3",
  "type": "Example",
  "number": "13",
  "title": "Supermarket Sales.",
  "body": " Supermarket Sales   The file Supermarket Transactions.xlsx contains over 14,000 transactions made by supermarket customers over a period of approximately two years.     We want to summarize categorical variables in a large dataset like this and create tables and charts like the ones shown in the image below.       Most of the variables in this dataset are categorical. Purchase Date is a date variable, and Children, Units Sold, and Revenue are all numerical. Transaction and Customer ID are only used to identify. All of the other variables are categorical.      "
},
{
  "id": "def-mean",
  "level": "2",
  "url": "sec-chapter2.html#def-mean",
  "type": "Definition",
  "number": "14",
  "title": "",
  "body": "  The mean ( or ) is the most common measure of central tendency and is calculated by summing all the data points and dividing by the size of the data set.     The mean is the sum of the data items divided by the number of items: where represents the sum of all the data items and represents the numbef of items.     The mean of a sample is symbolized by .    The mean of an entire population is symbolized by .      "
},
{
  "id": "subsec-summarizing-numerical-6",
  "level": "2",
  "url": "sec-chapter2.html#subsec-summarizing-numerical-6",
  "type": "Example",
  "number": "15",
  "title": "Mean\/Average Salary.",
  "body": " Mean\/Average Salary   Find the mean (or average) salary in the dataset below.           "
},
{
  "id": "def-median",
  "level": "2",
  "url": "sec-chapter2.html#def-median",
  "type": "Definition",
  "number": "16",
  "title": "",
  "body": "  The median is the value in the data set for which half of the observations are higher and half are lower.     To find the median of a group of data items without using Excel,   Arrange the data items in order, from smallest to largest.    If the number of data items is odd, the median is the data item in the middle of the list.    If the number of data items is even, the median is the mean of the two middle data items.      "
},
{
  "id": "def-mode",
  "level": "2",
  "url": "sec-chapter2.html#def-mode",
  "type": "Definition",
  "number": "17",
  "title": "",
  "body": "  The mode is the data value that occurs most often in a data set. If more than one data value has the highest frequency, then each of these data values is a mode. If there is no data value that occurs most often, then the data set has no mode.  (In many cases where a variable is essentially continuous, the mode might not be very interesting. However, sometimes it may reveal interesting information about our dataset.)   "
},
{
  "id": "subsec-summarizing-numerical-9",
  "level": "2",
  "url": "sec-chapter2.html#subsec-summarizing-numerical-9",
  "type": "Example",
  "number": "18",
  "title": "Baseball Salaries.",
  "body": " Baseball Salaries   The file Baseball Salaries.xlsx contains data on 841 Major League Baseball (MLB) players in the 2022 season.     There are four variables: the player’s team, name, position, and salary.   Objective: To learn how salaries are distributed across all 2022 MLB players.    [insert solutions...]   "
},
{
  "id": "def-percentiles-quartiles",
  "level": "2",
  "url": "sec-chapter2.html#def-percentiles-quartiles",
  "type": "Definition",
  "number": "19",
  "title": "Percentiles and Quartiles.",
  "body": " Percentiles and Quartiles   If of the items in a distribution are less than a particular data item, we say that the data item is in the th percentile of the distribution.   Quartiles are commonly encountered percentiles. Quartiles divide data sets into four equal parts.    Quartiles Example powered by Desmos    The first, second, and third quartiles in a data set are the values for the th, th, and th percentiles, respectively. They are denoted by , , and .  Note: By definition, the second quartile (50th percentile) is equal to the median.     "
},
{
  "id": "def-measures-variability",
  "level": "2",
  "url": "sec-chapter2.html#def-measures-variability",
  "type": "Definition",
  "number": "21",
  "title": "Measures of Variability.",
  "body": " Measures of Variability      The range is the maximimum value minus the minimum value.    The interquartile range (IQR) is .   The IQR is the range of the middle of the data.    It is less sensitive to extreme values than the range.       The variance is approximately the average of the squared deviations from the mean.    The sample variance is denoted by , and the population variance by .             In Excel, use VAR.S to obtain the sample variance and VAR.P to obtain the population variance.    A funcamental problem with variance is that it is in squared units. (For example, if our variable is , then variance would be in .)       The square root of the variance is the standard deviation , which is the square root of the variance.   The sample standard deviation , denoted by , is the square root of the sample variance.    The population standard deviation , denoted by , is the square root of the population variance.    In Excel, use STDEV.S to find and use STDEV.P to find .         "
},
{
  "id": "def-skew",
  "level": "2",
  "url": "sec-chapter2.html#def-skew",
  "type": "Definition",
  "number": "22",
  "title": "",
  "body": "   Skewness occurs when there is a lack of symmetry.   A variable can be skewed to the right (or positively skewed ) because of some really large values (e.g., really large baseball salaries)    Or it can be skewed to the left (or negatively skewed ) because of some really small values (e.g. temperature lows in Antarctica).    In Excel, a measure of skewness can be calculated with the SKEW function.      "
},
{
  "id": "fig-left-skew",
  "level": "2",
  "url": "sec-chapter2.html#fig-left-skew",
  "type": "Figure",
  "number": "23",
  "title": "",
  "body": " Left-skewed     "
},
{
  "id": "fig-symmetric",
  "level": "2",
  "url": "sec-chapter2.html#fig-symmetric",
  "type": "Figure",
  "number": "24",
  "title": "",
  "body": " Symmetric     "
},
{
  "id": "fig-right-skew",
  "level": "2",
  "url": "sec-chapter2.html#fig-right-skew",
  "type": "Figure",
  "number": "25",
  "title": "",
  "body": " Right-skewed     "
},
{
  "id": "ex-skew",
  "level": "2",
  "url": "sec-chapter2.html#ex-skew",
  "type": "Example",
  "number": "26",
  "title": "",
  "body": "  How are the mean and median related to each other in each of the following frequency distribution shapes?     symmetric    the mean and median are approximately equal      left-skewed    the median is greater than the mean; potential low outliers pull the mean left      right-skewed    the median is less than the mean; potential high outliers pull the mean right    "
},
{
  "id": "subsec-summarizing-numerical-17",
  "level": "2",
  "url": "sec-chapter2.html#subsec-summarizing-numerical-17",
  "type": "Question",
  "number": "27",
  "title": "",
  "body": " Statisticians generally use the median instead of the mean when reporting income. Why do you think this is?  "
},
{
  "id": "figure-geogebra-empirical",
  "level": "2",
  "url": "sec-chapter2.html#figure-geogebra-empirical",
  "type": "Figure",
  "number": "28",
  "title": "",
  "body": "  The Empirical Rule (Made in GeoGebra by Kady Schneiter)  Link to GeoGebra:     "
},
{
  "id": "subsec-empirical-rule-4",
  "level": "2",
  "url": "sec-chapter2.html#subsec-empirical-rule-4",
  "type": "Figure",
  "number": "29",
  "title": "",
  "body": " Normal Distribution visualizing standard deviations   Link to Desmos    "
},
{
  "id": "subsec-empirical-rule-5",
  "level": "2",
  "url": "sec-chapter2.html#subsec-empirical-rule-5",
  "type": "Example",
  "number": "30",
  "title": "Empirical Rule.",
  "body": " Empirical Rule   "
},
{
  "id": "subsec-empirical-rule-6",
  "level": "2",
  "url": "sec-chapter2.html#subsec-empirical-rule-6",
  "type": "Example",
  "number": "31",
  "title": "Empirical Rule.",
  "body": " Empirical Rule   "
},
{
  "id": "subsec-empirical-rule-7",
  "level": "2",
  "url": "sec-chapter2.html#subsec-empirical-rule-7",
  "type": "Example",
  "number": "32",
  "title": "Empirical Rule.",
  "body": " Empirical Rule   "
},
{
  "id": "def-histogram",
  "level": "2",
  "url": "sec-chapter2.html#def-histogram",
  "type": "Definition",
  "number": "33",
  "title": "",
  "body": "  A histogram is a chart for showing the distribution of a numerical variable.   It is based on binning the variable that is, dividing it up into discrete categories.    It is a column chart of the counts in the various categories.    A histogram is great for showing the shape of a distribution whether the distribution is symetric or skewed in one direction.      "
},
{
  "id": "subsec-charts-numeric-5",
  "level": "2",
  "url": "sec-chapter2.html#subsec-charts-numeric-5",
  "type": "Example",
  "number": "34",
  "title": "",
  "body": "  Histogram of 2022 Baseball Salaries  Create a histogram for Salary in the Excel file below using the histogram chart type on the Insert ribbon.     How is the distribution of baseball salaries skewed?    We should get a histogram that looks like the one below. This shows that the baseball salaries are heavily skewed to the right.      "
},
{
  "id": "def-boxplot",
  "level": "2",
  "url": "sec-chapter2.html#def-boxplot",
  "type": "Definition",
  "number": "35",
  "title": "",
  "body": "  A box plot (or box-and-whisker plot) is an alternative type of chart for showing the distribution of a numeric variable.   "
},
{
  "id": "subsec-charts-numeric-10",
  "level": "2",
  "url": "sec-chapter2.html#subsec-charts-numeric-10",
  "type": "Example",
  "number": "36",
  "title": "Average Rents Boxplot.",
  "body": " Average Rents Boxplot   The Excel file below includes average rent prices in a number of places in Colorado in quarter 3 of 2015. Create a box-and-whisker plot for the average rent prices and identify any outliers.           The only outlier is the value that is approximately , which is the average rent for Boulder\/Broomfield.  Looking at the chart, we can see that:                   The bars \/ whiskers go up\/down to the biggest\/smallest data values that are NOT outliers.  The mean is shown in the middle of the box . (It might be hard to see the label.) Here, the mean is approximately .  Since the mean is bigger than the median, this is right-skewed .   "
},
{
  "id": "subsec-charts-numeric-11",
  "level": "2",
  "url": "sec-chapter2.html#subsec-charts-numeric-11",
  "type": "Example",
  "number": "37",
  "title": "Box Plot of 2022 Baseball Salaries.",
  "body": " Box Plot of 2022 Baseball Salaries  Let's use the 2022 baseball salaries Excel file again:     To create a box plot of the 2018 baseball salaries in Excel, follow these steps:   select the entire Salary column    click the histogram chart type on the Insert ribbon    select the Box and Whisker chart.     Once you've created the chart, use this chart to decide how the distribution is skewed.   The chart should look like this:      The mean is much larger than the median, and so this distribution is right-skewed. (This is the same conclusion we came to from the histogram of this variable.)    There are many outliers on the high side.    There is virtually no whisker extending from the low side of the box.      "
},
{
  "id": "sec-chapter3",
  "level": "1",
  "url": "sec-chapter3.html",
  "type": "Section",
  "number": "",
  "title": "Chapter 3:  Finding Relationships between Variables",
  "body": " Chapter 3: Finding Relationships between Variables   Relationships between Categorical Variables  The most meaningful way to examine relationships between two categorical variables is with counts and corresponding charts of the counts.   You can find counts of the categories of either variable separately, as well as counts of the joint categories of the two variables    Corresponding percentages of totals and charts help tell the story.     It is customary to display all such counts in a table called a crosstabs (for crosstabulations). This is also sometimes called a contingency table (or a pivot table in Excel).   Relationship between two categorical variables   The file linked below lists the smoking and drinking habits of 8761 adults. (This is fictional data.)     We code each person in this dataset into one of three smoking and drinking categories:   Smoking: nonsmoker (NS), occasional smoker (OS), and heavy smoker (HS)    Drinking: nondrinker (ND), occasional drinker (OD), and heavy drinker (HD)     Use a crosstabs to explore the relationship between smoking and drinking.           Relationships between Categorical Variables and a Numerical Variable  The comparison problem is one of the most important problems in statistical analysis. It occurs whenever you want to compare a numerical measure across two or more subpopulations.  Examples:   The subpopulations are males and females, and the numerical measure is salary.    The subpopulations are different regions of the country, and the numerical measure is the cost of living.    The subpopulations are different days of the week, and the numerical measure is the number of customers going to a particular fast-food chain.      Baseball Salaries   The file Baseball Salaries 2022 Extra.xlsx contains several extra categorical variables in addition to the salary data examined in the previous chapter:    Position (Pitcher, Catcher, 1st-3rd Baseman, Des. Hitter, Shortstop or Outfielder)    Pitcher    League (American or National)    Division (National West, American East, etc.)    Yankees (if the team is the New York Yankees)    Playoff 2021 Team (if the team made it to the 2021 playoffs)    World Series 2021 Team (if the team made it to the 2021 World Series)      Objective: To break down baseball salaries by various categorical variables.    There are a lot of numbers and variables to digest here, and so it's difficult to get a clear picture of differences across positions.  It can be helpful to see a graphical summary of this information. Side-by-side boxplots are a good graphical way to compare the distribution of a numerical variable across categories of some categorical variables.  To create side-by-side box plots of salary by position:   Select data columns Position and Salary.    Select a box plot from the Statistical charts list on the Insert ribbon.      Similar results may be obtained when plotting the salary by pitcher\/non-pitcher.      Miscellanous insights from the boxplots:   Pitchers make about the same as other players (not including outliers).    The Yankees payroll is much larger than the payrolls for the rest of the teams.    Aside from the many outliers, the playoff teams tend to have larger payrolls than the non-playoff teams.         Relationships between Numeric Variables  To study relationships among numeric variables, a new type of chart, called a scatterplot , and two new summary measures, correlation , and covariance , are used.  These measures can be applied to any variables that are displayed numerically.  However, they are appropriate only for truly numerical variables, not for categorical variables that have been coded numerically.    A scatterplot is a scatter of points, where each point denotes the values of an observation for two selected variables.   It is a graphical method for detecting relationships between two numerical variables.    The two variables are often labeled generically as and , so a scatterplot is sometimes called an X-Y chart .    The purpose of a scatterplot is to make a relationship (or the lack of it) apparent.        Golf Statistics on the PGA tour   We imported 2003-2017 yearly statistics on the top 200 Professional Golf Association (PGA) Tour golf players into the file Golf Stats.xlsx.     The file includes yearly observations including age, earnings, events played, rounds played, 36-hole cuts made, top 10s, wins, statistics about efficiency in the various parts of the game (driving, putting, greens in regulation (GIR), and sand saves), as well as about hole scores (eagles, birdies, pars, and bogies.)   Objective: To use scatterplots in search of relationships in the golf data.  We want to explore possible relationships in the data by answering these questions:   Do younger players play more events?    Are earnings related to age?    Which is most strongly related to earnings: driving, putting, or greens in regulation?    Do the answers to these questions remain the same from year to year?       The scatterplots shown below are essentially a shapeless swarm of points indicating no relationship . Thus, the possibly surprising results are that age is practically unrelated to the number of events played and to earnings.    The scatterplots below confirm that players who play in more events tend to earn more (although there are a number of exceptions to this pattern), and players who make more 36-hole cuts tend to earn more.    The scatterplots below indicate a slight positive relationship between earnings and driving length and a faint relationship between earnings and driving accuracy (which is the percent of fairways hit).    The scatterplots below indicate a slight positive relationship between earnings and greens in regulation and a negative relationship between earnings and putting average.      Once you have a scatterplot, Excel enables you to superimpose one of several trend lines on the scatterplot.   A trend line is a line or curve that fits the scatter as well as possible.    This could be a straight line, or it could be one of several types of curves.     To add a trend line to a scatterplot, follow these steps:   right-click on any point in the chart,    select Add Trendline and    when the Trendline Options dialog box opens, select the type of curve fit you intent to display.      Trend Line   In the file below, add a trend line to the scatterplot for Yards\/Drive vs. Driving Accuracy.                sample covariance: measures the direction of the linear relationship between two variables   The covariance between and , denoted by Covar(X,Y), is given by       Covariance is essentially an average of products of deviations from means.    Covariance has a serious limitation as a descriptive measure because it is very sensititve to the units in which and are measured.       sample correlation coefficient: measures both the strength and direction of the linear relationship between two variables   The correlation between and , denoted by Correl(X,Y), is given by     Correlation is a unitless quantity that is unaffected by the measurement scale.    The correlation is always between and . The closer it is to either of these extremes, the closer the points in a scatterplot are to a straight line, either in the negative or positive direction.          Correlation (Made in GeoGebra by Zbynek Konecny)     Golf Statistics (Continued)   In the previous subsection, you saw how relationships between several of the golf variables can be detected with scatterplots.  Build a correlation table of each pair of golf variables using Excel's functions CORREL and INDIRECT. Follow these steps:   Select all columns of variables to be correlated, including their variable names in the top row, and create range names with the Create from Selection button on the Formulas ribbon.    Copy variable names to the top row and left column of your correlation table.    Create a copyable formula involving the CORREL and INDIRECT functions to calculate all correlations in the table.             "
},
{
  "id": "subsec-relationships-categorical-4",
  "level": "2",
  "url": "sec-chapter3.html#subsec-relationships-categorical-4",
  "type": "Example",
  "number": "38",
  "title": "Relationship between two categorical variables.",
  "body": " Relationship between two categorical variables   The file linked below lists the smoking and drinking habits of 8761 adults. (This is fictional data.)     We code each person in this dataset into one of three smoking and drinking categories:   Smoking: nonsmoker (NS), occasional smoker (OS), and heavy smoker (HS)    Drinking: nondrinker (ND), occasional drinker (OD), and heavy drinker (HD)     Use a crosstabs to explore the relationship between smoking and drinking.        "
},
{
  "id": "subsec-relationships-categorical-numerical-4",
  "level": "2",
  "url": "sec-chapter3.html#subsec-relationships-categorical-numerical-4",
  "type": "Example",
  "number": "39",
  "title": "Baseball Salaries.",
  "body": " Baseball Salaries   The file Baseball Salaries 2022 Extra.xlsx contains several extra categorical variables in addition to the salary data examined in the previous chapter:    Position (Pitcher, Catcher, 1st-3rd Baseman, Des. Hitter, Shortstop or Outfielder)    Pitcher    League (American or National)    Division (National West, American East, etc.)    Yankees (if the team is the New York Yankees)    Playoff 2021 Team (if the team made it to the 2021 playoffs)    World Series 2021 Team (if the team made it to the 2021 World Series)      Objective: To break down baseball salaries by various categorical variables.    There are a lot of numbers and variables to digest here, and so it's difficult to get a clear picture of differences across positions.  It can be helpful to see a graphical summary of this information. Side-by-side boxplots are a good graphical way to compare the distribution of a numerical variable across categories of some categorical variables.  To create side-by-side box plots of salary by position:   Select data columns Position and Salary.    Select a box plot from the Statistical charts list on the Insert ribbon.      Similar results may be obtained when plotting the salary by pitcher\/non-pitcher.      Miscellanous insights from the boxplots:   Pitchers make about the same as other players (not including outliers).    The Yankees payroll is much larger than the payrolls for the rest of the teams.    Aside from the many outliers, the playoff teams tend to have larger payrolls than the non-playoff teams.      "
},
{
  "id": "def-scatterplot",
  "level": "2",
  "url": "sec-chapter3.html#def-scatterplot",
  "type": "Definition",
  "number": "40",
  "title": "",
  "body": "  A scatterplot is a scatter of points, where each point denotes the values of an observation for two selected variables.   It is a graphical method for detecting relationships between two numerical variables.    The two variables are often labeled generically as and , so a scatterplot is sometimes called an X-Y chart .    The purpose of a scatterplot is to make a relationship (or the lack of it) apparent.      "
},
{
  "id": "subsec-relationships-numeric-6",
  "level": "2",
  "url": "sec-chapter3.html#subsec-relationships-numeric-6",
  "type": "Example",
  "number": "41",
  "title": "Golf Statistics on the PGA tour.",
  "body": " Golf Statistics on the PGA tour   We imported 2003-2017 yearly statistics on the top 200 Professional Golf Association (PGA) Tour golf players into the file Golf Stats.xlsx.     The file includes yearly observations including age, earnings, events played, rounds played, 36-hole cuts made, top 10s, wins, statistics about efficiency in the various parts of the game (driving, putting, greens in regulation (GIR), and sand saves), as well as about hole scores (eagles, birdies, pars, and bogies.)   Objective: To use scatterplots in search of relationships in the golf data.  We want to explore possible relationships in the data by answering these questions:   Do younger players play more events?    Are earnings related to age?    Which is most strongly related to earnings: driving, putting, or greens in regulation?    Do the answers to these questions remain the same from year to year?       The scatterplots shown below are essentially a shapeless swarm of points indicating no relationship . Thus, the possibly surprising results are that age is practically unrelated to the number of events played and to earnings.    The scatterplots below confirm that players who play in more events tend to earn more (although there are a number of exceptions to this pattern), and players who make more 36-hole cuts tend to earn more.    The scatterplots below indicate a slight positive relationship between earnings and driving length and a faint relationship between earnings and driving accuracy (which is the percent of fairways hit).    The scatterplots below indicate a slight positive relationship between earnings and greens in regulation and a negative relationship between earnings and putting average.     "
},
{
  "id": "subsec-relationships-numeric-9",
  "level": "2",
  "url": "sec-chapter3.html#subsec-relationships-numeric-9",
  "type": "Example",
  "number": "42",
  "title": "Trend Line.",
  "body": " Trend Line   In the file below, add a trend line to the scatterplot for Yards\/Drive vs. Driving Accuracy.         "
},
{
  "id": "def-cov-correl",
  "level": "2",
  "url": "sec-chapter3.html#def-cov-correl",
  "type": "Definition",
  "number": "43",
  "title": "",
  "body": "      sample covariance: measures the direction of the linear relationship between two variables   The covariance between and , denoted by Covar(X,Y), is given by       Covariance is essentially an average of products of deviations from means.    Covariance has a serious limitation as a descriptive measure because it is very sensititve to the units in which and are measured.       sample correlation coefficient: measures both the strength and direction of the linear relationship between two variables   The correlation between and , denoted by Correl(X,Y), is given by     Correlation is a unitless quantity that is unaffected by the measurement scale.    The correlation is always between and . The closer it is to either of these extremes, the closer the points in a scatterplot are to a straight line, either in the negative or positive direction.        "
},
{
  "id": "figure-geogebra-correlation",
  "level": "2",
  "url": "sec-chapter3.html#figure-geogebra-correlation",
  "type": "Figure",
  "number": "44",
  "title": "",
  "body": " Correlation (Made in GeoGebra by Zbynek Konecny)   "
},
{
  "id": "subsec-relationships-numeric-12",
  "level": "2",
  "url": "sec-chapter3.html#subsec-relationships-numeric-12",
  "type": "Example",
  "number": "45",
  "title": "Golf Statistics (Continued).",
  "body": " Golf Statistics (Continued)   In the previous subsection, you saw how relationships between several of the golf variables can be detected with scatterplots.  Build a correlation table of each pair of golf variables using Excel's functions CORREL and INDIRECT. Follow these steps:   Select all columns of variables to be correlated, including their variable names in the top row, and create range names with the Create from Selection button on the Formulas ribbon.    Copy variable names to the top row and left column of your correlation table.    Create a copyable formula involving the CORREL and INDIRECT functions to calculate all correlations in the table.           "
},
{
  "id": "sec-week1-additional-examples",
  "level": "1",
  "url": "sec-week1-additional-examples.html",
  "type": "Section",
  "number": "",
  "title": "Additional Examples",
  "body": " Additional Examples   Gasoline Prices   The file P02_50.xlsx contains the average price of gasoline in each of the 50 states for each of several years. (Note: You will need to clean \/manipulate the data to some extent before performing the analyses requested below.)        Compare the distributions of gasoline price data (one for each year) across states. Specifically, did the mean and standard deviation of these distributions change over time? If so, how do you explain the trends?           In which regions of the country did gasoline prices change the most?           In which regions of the country did gasoline prices remain relatively stable?           Alcohol Sales   The file P03_14.xlsx contains monthly sales (in millions of dollars) of beer, wine, and liquor. The data have not been seasonally adjusted, so there might be seasonal patterns that can be discovered.        Create a new Month Name variable with values Jan, Feb, and so on. (Use Excel's MONTH function and then a lookup table.)           Create side-by-side box plots of Total Sales broken down by Month Name. Is there any evidence of differences across months for either the level of sales or the variability of sales?          "
},
{
  "id": "sec-week1-additional-examples-2",
  "level": "2",
  "url": "sec-week1-additional-examples.html#sec-week1-additional-examples-2",
  "type": "Example",
  "number": "46",
  "title": "Gasoline Prices.",
  "body": " Gasoline Prices   The file P02_50.xlsx contains the average price of gasoline in each of the 50 states for each of several years. (Note: You will need to clean \/manipulate the data to some extent before performing the analyses requested below.)        Compare the distributions of gasoline price data (one for each year) across states. Specifically, did the mean and standard deviation of these distributions change over time? If so, how do you explain the trends?           In which regions of the country did gasoline prices change the most?           In which regions of the country did gasoline prices remain relatively stable?         "
},
{
  "id": "sec-week1-additional-examples-3",
  "level": "2",
  "url": "sec-week1-additional-examples.html#sec-week1-additional-examples-3",
  "type": "Example",
  "number": "47",
  "title": "Alcohol Sales.",
  "body": " Alcohol Sales   The file P03_14.xlsx contains monthly sales (in millions of dollars) of beer, wine, and liquor. The data have not been seasonally adjusted, so there might be seasonal patterns that can be discovered.        Create a new Month Name variable with values Jan, Feb, and so on. (Use Excel's MONTH function and then a lookup table.)           Create side-by-side box plots of Total Sales broken down by Month Name. Is there any evidence of differences across months for either the level of sales or the variability of sales?         "
},
{
  "id": "sec-chapter6",
  "level": "1",
  "url": "sec-chapter6.html",
  "type": "Section",
  "number": "",
  "title": "Chapter 6",
  "body": " Chapter 6   Probability  In many situations, the uncertain quantity is a numerical quantity. In the language of probability, it is called a random variable .  A probability distribution lists all of the possible values of the random variable and their corresponding probabilities.   Uncertainty and risk are sometimes used interchangeably, but they are not really the same. You typically have no control over uncertainty; it is something that simply exists. In contrast, risk depends on your position. Even if something is uncertain, there is no risk if it makes no difference to you.    The sample space for an experiment consists of all possible outcomes e.g., if I'm flipping a coin, the sample space is .    Label the outcomes in a sample space as . Let be the probability associated with outcome .  Two probability facts:   The probability associated with any outcome must be between and .     for each outcome .     The sum of the probabilities over all possible outcomes must be equal to .     The complement , , is defined as all outcomes in the sample space that are not in .      The complement rule:    If we subtract from both sides of the above equation, we get:       Suppose we choose two consumers at random to try a new product, and we keep track of if each consumer likes or dislikes the product. Consumers are equally likely to like or dislike this product (and those are the only options). What is the probability that at least one dislikes the product?    There are four outcomes here:   Person 1 likes, Person 2 likes    Person 1 likes, Person 2 dislikes    Person 1 dislikes, Person 2 likes    Person 1 dislikes, Person 2 dislikes     Three of these outcomes have at least one dislike , so the probability that at least one of the two consumers dislikes the product is .      The intersection of Events A and B represents the number of times when events A and B occur at the same time   Notation:     An outcome is in if it is in AND in .    The union of Events A and B represents the number of times when event A or event B or both occur.   Notation:     An outcome is in if it is in OR in .         Union and Intersection (Made in GeoGebra by Vaibhav Zade)  Link to GeoGebra:         Two events are mutually exclusive if they have no outcomes in common.     The addition rule for probabilities is used to calculate the probability of the union of events. It depends on knowing whether or not two events are mutually exclusive.     For mutually exclusive events,     For events that are not mutually exclusive,        Computing the Probability of Mutually Exclusive Events   Assume we're rolling two 6-sided dice, and we're interested in the value of the sum of the two dice. Below are the possible dice sums and the number of ways we could get a combination of two dice that add up to that sum.     Die Sum  Frequency    2  1    3  2    4  3    5  4    6  5    7  6    8  5    9  4    10  3    11  2    12  1    Sum  36        Let . Find .           Let . Find .           Find .           Let . Find .           Let . Find .           Find .           Find .             Conditional probability is the probability that event A will occur given that event B has occurred.  This probability is denoted by , and is the probability of A given B .     (Made in GeoGebra by Virginia Keith)      Which of the following is the formula used to calculate ?                                      Conditional probability example   Let H be the event that a patient has a headache, and let T be the event that a patient has a brain tumor.                     What is the probability that a patient with a headache has a brain tumor? (We're looking for .)     .  To find , we need to use the information we're given, along with the formula for conditional probability that we saw earlier.  Using the formula for conditional probability, we get:   If we multiply both sides of the equation above by , we'll get   Plugging in the values we were given in the problem, we get   So      Assessing Uncertainty at Bender Company   Bender Company supplies building materials to contractors and has a contract to fulfill an order by the end of July. However, there's uncertainty about meeting this deadline because they aren't sure if they'll get the necessary materials from a supplier by mid-July. Today is July 1st. How can they assess this uncertainty?  Let A be the event that Bender meets its end-of-July deadline, and let B be the event that Bender receives the materials it needs from its supplier by the middle of July.   Objective: Apply probability rules to calculate the probability that Bender will meet its end-of-July deadline, given the information it has at the beginning of July.  Bender estimates that the chances of getting the materials on time are 2 out of 3, so that .  Bender estimates that if it receives the required materials on time, the chances of meeting the deadline are 3 out of 4, so that .  The uncertain situation is depicted graphically in the form of a probability tree .     The addition rule for mutually exclusive events implies that          Two events are independent if the occurrence of one event has no impact on the occurrence of the other event. The definition for two independent events is:     Events are dependent if the occurrence of one event affects the occurrence of another event.        The multiplication rule for probabilities is used to calculate the probability for intersection (or joint probability) of two events occurring.  It depends on knowing whether or not two events are independent or dependent.   For dependent events,     For independent events,       Many things in our world involve some level of uncertainty. We want to use tools from probability to make decisions and see what we can confidently say about whatever it is we're investigating.  A random variable is a variable whose possible values are the result of some random process, or experiment.  Examples of Random Variables:   Coin toss: The number of heads from tossing two coins    Dice: The outcome of rolling a die    Stock dividend: The expected dividend payment on a stock    Investment returns: The expected standard deviation of investment returns    Cars passing a road: The number of cars that drive through a certain intersection in a given time period      The 2020 United States Census found the number of households of different sizes. (Source: Table H2 from )  Below are the probabilities for different values of household size.     Size  1 member  2 members  3 or more members    Probability  0.290  0.350  0.360         What was the average household size in the United States in 2020?        The mean, or expected value of a discrete probability distribution is the weighted average of all outcomes of the random variable.     The expected monetary value is the mean when the discrete random variable is in dollars ($)    The variance of a discrete probability distribution measures the spread of the individual values around the mean.     The standard deviation of a discrete probability distribution measures the dispersion of the outcome of the random variable in relation to the mean.         Market Return  An investor believes there are five possible outcomes for the national economy in the coming year.     Economic outcome  Probability  Market return    Rapid Expansion  0.12     Moderate Expansion  0.40     No Growth  0.25     Moderate Contraction  0.15     Serious Contraction  0.08      For each outcome, the investor has estimated the market return and assessed the related probability.  Compute the mean, variance, and standard deviation of the probability distribution of the market return for the coming year.  (We'll compute the summary measures using the function SUMPRODUCT in Excel.)  [insert Excel file]     Discrete and Continuous Random Variables    Two Types of Random Variables:  discrete random variable: outcomes are whole numbers after performing an experiment  continuous random variable: outcomes are any numerical value (including decimals or fractions) after performing an experiment        Which of the following are discrete random variables?      The number of heads from tossing two coins      The outcome of rolling a die      The expected dividend payment on a stock      The expected standard deviation of investment returns      The number of cars that drive through a certain intersection in a given time period      The height of a random student at UCCS      For continuous distributions, instead of a list of possible values, there is a continuum of possible values, such as all values between 0 and 100, or all values greater than 0.  Instead of assigning probabilities to each individual value (since there are infinitely-many possible values), the total probability of 1 is spread over the interval. The key to this spreading is called a density function , which acts a bit like a histogram. The higher the value of the density function, the more likely values in that portion of the interval are to occur.    Continuous Distributions and Density Functions    A density function , usually denoted by , specifies the probability distribution of a continuous random variable, .   The higher is, the more likely is.    The total area between the graph of and the horizontal axis, which represents the total probability, is equal to 1.     is nonnegative for all possible values of .    Probabilities are found from a density function as areas under the curve.    Normal Distribution Probability Calculator (Made in GeoGebra by Andreas Lindner) Area under the curve is the probability of being between the two values chosen.            The Normal Distribution  The single most important distribution in statistics is the normal distribution (for reasons we'll see later). It is a continuous distribution and the basis of the familiar symmetric bell-shaped curve.    In the applet below, how does changing the mean and standard deviation change the normal distribution curve?    Normal Distribution - Change mean and standard deviation (Made in GeoGebra by Meg Clemens)      When the original random variable, , follows a normal distribution, -scores also follow a normal distribution with , . It is called the standard normal distribution .     Graph of Standard Normal Distribution powered by Desmos      To standardize a variable, subtract its mean and then divide the difference by the standard deviation:   Standardizing (also called finding the -value) allows measuring variables with different means and\/or standard deviations on a single scale.  A -value tells us the number of standard deviations that the original value is to the right or left of the mean.   If is positive, the original value is to the right of the mean.    If is negative, the original value is to the left of the mean.        Standardizing Returns from Mutual Funds  The annual returns for 30 mutual funds are included in the file Standardizing.xlsx. [insert Excel file]  Calculate the mean and standard deviation of each annual return and then use the standardizing formula to calculate the corresponding Z-value.  Objective: To use Excel® to standardize annual returns of various mutual funds.     A cumulative distribution , , represents the probability that the random variable is less than or equal to :    represents the area under the density function to the left of .   is the area under the density function between and .      Two types of calculations are typically made with normal distributions: finding probabilities and finding percentiles.  Two functions are used for normal probability calculations return left-tail probabilities:    applies only to  standard normal calculations     applies to any normal distributions       TRUE (or 1) is used to obtain the cumulative normal probability (which is usually what is required in this class when we're working with continuous distributions).    Percentile calculations that take a probability and return a value are often called inverse calculations.  The Excel functions for normal percentile calculations are    where is a probability you supply and returns an value     applies to standard normal distribution calculations and returns a -value       Using NORM.DIST to Compute Normal Probabilities   The distribution for customer demand (units per month) is normal with mean ( ) = 750 and standard deviation ( ) = 100     Find the probability that demand will be at most 900 units\/month.           Find the probability that demand will exceed 700 units\/month.           Find the probability that demand will be between 700 and 900 units\/month.           What level of demand would be exceeded at most of the time?    This question is asking us to find the such that the probability . (That is, we want to find the point that has an area of 0.9 to the left.)         Check that the Empirical Rule requirement that approximately of the data is within 2 standard deviations.    The mean is , and the standard deviation is , so if we go up and down from the mean by 2 standard deviations, we will be looking at the interval between and .          Central Limit Theorem  In addition to knowing how individual data values vary about the mean for a population, statisticians are interested in knowing how the means of samples of the same size taken from the same population vary about the population mean. (i.e., how do groups of data compare to the overall data?) This leads to arguably the most important topic in all of statistics, which is called the Central Limit Theorem .    In short, the Central Limit Theorem says:  For any population distribution with a sufficiently large sample, the sample means are normally distributed.    To see this, you can explore using the applet below to draw samples from a normal distribution and explore how sample means behave.   To change the sample size, enter for the number you want to be the sample size.   (This applet was made in GeoGebra by Steve Phelps.) Link to GeoGebra:     There are three important properties that describe the distribution of sample means:   The sampling distribution of the mean of a random variable drawn from any population is approximately normal for sufficiently large sample size. The larger the sample size, the more closely the sample distribution resembles a normal distribution.    The mean of the sample means will be the same as the population mean; that is, .    The standard deviation of the sample means will be smaller than the standard deviation of the population; specifically,      There are basically three scenarios that come up that involve the use of the Central Limit Theorem:   If the samples are drawn from a normal population, then the sampling distribution of the sample means will also be normally distributed regardless of the size of the samples.    The sampling distribution of the sample means will be normally distributed when samples of size are drawn from a population that is not necessarily normal.    If samples of size are drawn from a population that is not necessarily normal, then the Central Limit Theorem does not apply and we cannot draw conclusions about the sampling distribution of the sample means.     Below is a nice video with more explanation about the Central Limit Theorem in case you're interested.    3Blue1Brown Video: But what is the Central Limit Theorem?        The Probability Distribution of a Random Variable  We've been discussing the Normal Distribution, which is continuous . Now we're going to discuss probability distributions of discrete random variables.  To specify the probability distribution of , we need to specify its possible values and their probabilities. We assume that there are possible values, denoted by .  The probability of a typical value is denoted in one of two ways, either or .  Probability distributions must satisfy two criteria:   The probabilities must be nonnegative.    They must sum to 1.       The Binomial Distribution    A binomial experiment is a probability experiment possessing the following characteristics:   It has a fixed number of trials, .    Each trial has only two possible outcomes: success or failure.    The probability of success, , and the probability of failure, , are constant.    Each trial is independent of the other trials.     The outcomes of a binomial experiment and the corresponding probabilities of these outcomes are called a binomial distribution .    Define to be the random number of successes in the trials. Then has a binomial distribution with parameters and .   Binomial Distribution - Interactive (Made in GeoGebra by Vivax Solutions)     It can be shown that the mean and standard deviation of a binomial distribution with parameters and are given by the following equations:     In Excel:         Computing Binomial Probabilities   Suppose 10 individuals receive a telemarking promotion. Each individual has a 0.2 probability of making a purchase. Find the probability that exactly 3 of the 10 individuals make a purchase.    Let .        Binomial Matching Activity  Go to this link to do a matching activity to practice calculating probabilities for binomial distributions: Link to Desmos Binomial Matching Activity (After clicking on the link, you can choose Continue without signing in .)  (Below are the answers to this activity.)      10  A    9  C    8  E    7  F    6  B    5  Q    4  Z    3  P    2  U    1  T        Daily Sales at a Supermarket   Historical data indicate that the amount spent per customer at a supermarket is normally distributed with mean and standard deviation is . If 500 customers shop daily, calculate and for the number of customers who spend at least . Then calculate the probability that at least of all customers spend at least .  [insert Excel file]    [insert answers....]      The Poisson and Exponential Distributions  Two other examples of probability distributions are the Poisson Distribution and the Exponential Distribution .  In many statistical applications, these distributions play a less important role than the binomial and the normal distributions. However, in many applied management science models, the Poisson and exponential distributions are key distributions.  For example, much of the study of probabilistic inventory models, queuing models, and reliability models relies heavily on these two distributions.    The Poisson distribution is a discrete distribution. It usually applies to the number of occurrences of an event occurring within a specified period of time or space.  Its possible values are all of the nonnegative integers: 0, 1, 2, and so on there is no upper limit.  Even though there is an infinite number of possible values, this causes no real problems because the probabilities of all sufficiently large values are very close to zero.  The Poisson distribution is characterized by a single parameter, usually labeled (Greek lambda), which must be positive.    is often called a rate arrivals per hour, for example     is both the mean and the variance of the Poisson distribution             In Excel, we'll use the formula: where cumulative=TRUE ( or fewer occurrences) or FALSE (exactly occurrences).       Managing TV Inventory  A department store needs to decide on an inventory policy for stocking TVs.  Monthly demand varies randomly, with a historical average of 17 TVs sold per month.   Objective: To model the probability distribution of monthly demand for plasma screen TVs with a Poisson distribution.  Let be the demand in a given month, with the historical average demand per month being .  [insert Excel file]     Exponential Distribution   The exponential probability distribution is a continuous distribution commonly used in business to measure the time between customer arrivals or the time between failures in a business process  The mathematical expression that describes the shape of the curve for the exponential probability distribution is called the exponential probability density function:   Recall the we saw previously when the discrete Poisson distribution was introduced. It is not a coincidence that we are using in both of these distributions. A discrete random variable that follows a Poisson distribution with a mean equal to has a counterpart continuous random variable that follows the exponential distribution with a mean equal to .  (If the number of events occurring during an interval of time has a Poisson distribution, then the time between events is exponentially distributed.)  It is easy to confuse the two -- try to remember that is a countable (discrete) rate while is a measurable (continuous) interval.  A small bit of good news: the standard deviation for an exponential distribution is equal to its mean. That is, .   The only parameter in the formula is . Let's look at how it impacts the shape of the distribution.  Exponential Distribution powered by Desmos          Conclusion  The normal distribution is the cornerstone for much of statistical theorey.   As you will see in later chapters on statistical inference and regression, an assumption of normality is behind most of the procedures we use.    Therefore, it is important for you to understand the properties of the normal distribution and how to work with it in Excel.     The binomial, Poisson, and exponential distributions are also important, although not used as frequently as the normal distribution in our textbook.   The examples we have discussed indicate how these distributions can be used in various business situations.     Finally, when a situation involves uncertainty, the rules of probability are relevant.   Although we haven't discussed the mathematical details of probability in much depth, you must be familiar with the basic rules of probability discussed here.      "
},
{
  "id": "def-sample-space",
  "level": "2",
  "url": "sec-chapter6.html#def-sample-space",
  "type": "Definition",
  "number": "48",
  "title": "",
  "body": "  The sample space for an experiment consists of all possible outcomes e.g., if I'm flipping a coin, the sample space is .   "
},
{
  "id": "def-complement",
  "level": "2",
  "url": "sec-chapter6.html#def-complement",
  "type": "Definition",
  "number": "49",
  "title": "",
  "body": "  The complement , , is defined as all outcomes in the sample space that are not in .   "
},
{
  "id": "subsec-probability-11",
  "level": "2",
  "url": "sec-chapter6.html#subsec-probability-11",
  "type": "Example",
  "number": "50",
  "title": "",
  "body": "  Suppose we choose two consumers at random to try a new product, and we keep track of if each consumer likes or dislikes the product. Consumers are equally likely to like or dislike this product (and those are the only options). What is the probability that at least one dislikes the product?    There are four outcomes here:   Person 1 likes, Person 2 likes    Person 1 likes, Person 2 dislikes    Person 1 dislikes, Person 2 likes    Person 1 dislikes, Person 2 dislikes     Three of these outcomes have at least one dislike , so the probability that at least one of the two consumers dislikes the product is .   "
},
{
  "id": "def-intersection-union",
  "level": "2",
  "url": "sec-chapter6.html#def-intersection-union",
  "type": "Definition",
  "number": "51",
  "title": "",
  "body": "  The intersection of Events A and B represents the number of times when events A and B occur at the same time   Notation:     An outcome is in if it is in AND in .    The union of Events A and B represents the number of times when event A or event B or both occur.   Notation:     An outcome is in if it is in OR in .         Union and Intersection (Made in GeoGebra by Vaibhav Zade)  Link to GeoGebra:      "
},
{
  "id": "def-mutually-exclusive",
  "level": "2",
  "url": "sec-chapter6.html#def-mutually-exclusive",
  "type": "Definition",
  "number": "53",
  "title": "",
  "body": "  Two events are mutually exclusive if they have no outcomes in common.   "
},
{
  "id": "subsec-probability-15",
  "level": "2",
  "url": "sec-chapter6.html#subsec-probability-15",
  "type": "Example",
  "number": "54",
  "title": "Computing the Probability of Mutually Exclusive Events.",
  "body": " Computing the Probability of Mutually Exclusive Events   Assume we're rolling two 6-sided dice, and we're interested in the value of the sum of the two dice. Below are the possible dice sums and the number of ways we could get a combination of two dice that add up to that sum.     Die Sum  Frequency    2  1    3  2    4  3    5  4    6  5    7  6    8  5    9  4    10  3    11  2    12  1    Sum  36        Let . Find .           Let . Find .           Find .           Let . Find .           Let . Find .           Find .           Find .         "
},
{
  "id": "def-condition-probability",
  "level": "2",
  "url": "sec-chapter6.html#def-condition-probability",
  "type": "Definition",
  "number": "55",
  "title": "",
  "body": "   Conditional probability is the probability that event A will occur given that event B has occurred.  This probability is denoted by , and is the probability of A given B .   "
},
{
  "id": "figure-geogebra-conditional-prob",
  "level": "2",
  "url": "sec-chapter6.html#figure-geogebra-conditional-prob",
  "type": "Figure",
  "number": "56",
  "title": "",
  "body": " (Made in GeoGebra by Virginia Keith)   "
},
{
  "id": "subsec-probability-18",
  "level": "2",
  "url": "sec-chapter6.html#subsec-probability-18",
  "type": "Example",
  "number": "57",
  "title": "",
  "body": "  Which of the following is the formula used to calculate ?                                 "
},
{
  "id": "subsec-probability-19",
  "level": "2",
  "url": "sec-chapter6.html#subsec-probability-19",
  "type": "Note",
  "number": "58",
  "title": "",
  "body": "  "
},
{
  "id": "subsec-probability-20",
  "level": "2",
  "url": "sec-chapter6.html#subsec-probability-20",
  "type": "Example",
  "number": "59",
  "title": "Conditional probability example.",
  "body": " Conditional probability example   Let H be the event that a patient has a headache, and let T be the event that a patient has a brain tumor.                     What is the probability that a patient with a headache has a brain tumor? (We're looking for .)     .  To find , we need to use the information we're given, along with the formula for conditional probability that we saw earlier.  Using the formula for conditional probability, we get:   If we multiply both sides of the equation above by , we'll get   Plugging in the values we were given in the problem, we get   So    "
},
{
  "id": "subsec-probability-21",
  "level": "2",
  "url": "sec-chapter6.html#subsec-probability-21",
  "type": "Example",
  "number": "60",
  "title": "Assessing Uncertainty at Bender Company.",
  "body": " Assessing Uncertainty at Bender Company   Bender Company supplies building materials to contractors and has a contract to fulfill an order by the end of July. However, there's uncertainty about meeting this deadline because they aren't sure if they'll get the necessary materials from a supplier by mid-July. Today is July 1st. How can they assess this uncertainty?  Let A be the event that Bender meets its end-of-July deadline, and let B be the event that Bender receives the materials it needs from its supplier by the middle of July.   Objective: Apply probability rules to calculate the probability that Bender will meet its end-of-July deadline, given the information it has at the beginning of July.  Bender estimates that the chances of getting the materials on time are 2 out of 3, so that .  Bender estimates that if it receives the required materials on time, the chances of meeting the deadline are 3 out of 4, so that .  The uncertain situation is depicted graphically in the form of a probability tree .     The addition rule for mutually exclusive events implies that    "
},
{
  "id": "def-independent-events",
  "level": "2",
  "url": "sec-chapter6.html#def-independent-events",
  "type": "Definition",
  "number": "61",
  "title": "",
  "body": "     Two events are independent if the occurrence of one event has no impact on the occurrence of the other event. The definition for two independent events is:     Events are dependent if the occurrence of one event affects the occurrence of another event.      "
},
{
  "id": "subsec-probability-27",
  "level": "2",
  "url": "sec-chapter6.html#subsec-probability-27",
  "type": "Investigation",
  "number": "62",
  "title": "",
  "body": " The 2020 United States Census found the number of households of different sizes. (Source: Table H2 from )  Below are the probabilities for different values of household size.     Size  1 member  2 members  3 or more members    Probability  0.290  0.350  0.360         What was the average household size in the United States in 2020?  "
},
{
  "id": "subsec-probability-28",
  "level": "2",
  "url": "sec-chapter6.html#subsec-probability-28",
  "type": "Definition",
  "number": "63",
  "title": "",
  "body": "     The mean, or expected value of a discrete probability distribution is the weighted average of all outcomes of the random variable.     The expected monetary value is the mean when the discrete random variable is in dollars ($)    The variance of a discrete probability distribution measures the spread of the individual values around the mean.     The standard deviation of a discrete probability distribution measures the dispersion of the outcome of the random variable in relation to the mean.       "
},
{
  "id": "subsec-probability-29",
  "level": "2",
  "url": "sec-chapter6.html#subsec-probability-29",
  "type": "Example",
  "number": "64",
  "title": "Market Return.",
  "body": " Market Return  An investor believes there are five possible outcomes for the national economy in the coming year.     Economic outcome  Probability  Market return    Rapid Expansion  0.12     Moderate Expansion  0.40     No Growth  0.25     Moderate Contraction  0.15     Serious Contraction  0.08      For each outcome, the investor has estimated the market return and assessed the related probability.  Compute the mean, variance, and standard deviation of the probability distribution of the market return for the coming year.  (We'll compute the summary measures using the function SUMPRODUCT in Excel.)  [insert Excel file]  "
},
{
  "id": "def-RandomVariables",
  "level": "2",
  "url": "sec-chapter6.html#def-RandomVariables",
  "type": "Definition",
  "number": "65",
  "title": "",
  "body": "  Two Types of Random Variables:  discrete random variable: outcomes are whole numbers after performing an experiment  continuous random variable: outcomes are any numerical value (including decimals or fractions) after performing an experiment     "
},
{
  "id": "subsec-discrete-continuous-3",
  "level": "2",
  "url": "sec-chapter6.html#subsec-discrete-continuous-3",
  "type": "Example",
  "number": "66",
  "title": "",
  "body": "  Which of the following are discrete random variables?      The number of heads from tossing two coins      The outcome of rolling a die      The expected dividend payment on a stock      The expected standard deviation of investment returns      The number of cars that drive through a certain intersection in a given time period      The height of a random student at UCCS     "
},
{
  "id": "def-density-function",
  "level": "2",
  "url": "sec-chapter6.html#def-density-function",
  "type": "Definition",
  "number": "67",
  "title": "",
  "body": "  A density function , usually denoted by , specifies the probability distribution of a continuous random variable, .   The higher is, the more likely is.    The total area between the graph of and the horizontal axis, which represents the total probability, is equal to 1.     is nonnegative for all possible values of .    Probabilities are found from a density function as areas under the curve.    Normal Distribution Probability Calculator (Made in GeoGebra by Andreas Lindner) Area under the curve is the probability of being between the two values chosen.         "
},
{
  "id": "subsec-normal-dist-3",
  "level": "2",
  "url": "sec-chapter6.html#subsec-normal-dist-3",
  "type": "Question",
  "number": "69",
  "title": "",
  "body": " In the applet below, how does changing the mean and standard deviation change the normal distribution curve?  "
},
{
  "id": "figure-geogebra-normal-dist-changing-parameters",
  "level": "2",
  "url": "sec-chapter6.html#figure-geogebra-normal-dist-changing-parameters",
  "type": "Figure",
  "number": "70",
  "title": "",
  "body": " Normal Distribution - Change mean and standard deviation (Made in GeoGebra by Meg Clemens)   "
},
{
  "id": "def-standard-normal",
  "level": "2",
  "url": "sec-chapter6.html#def-standard-normal",
  "type": "Definition",
  "number": "71",
  "title": "",
  "body": "  When the original random variable, , follows a normal distribution, -scores also follow a normal distribution with , . It is called the standard normal distribution .   "
},
{
  "id": "subsec-normal-dist-6",
  "level": "2",
  "url": "sec-chapter6.html#subsec-normal-dist-6",
  "type": "Figure",
  "number": "72",
  "title": "",
  "body": " Graph of Standard Normal Distribution powered by Desmos   "
},
{
  "id": "def-standardizing",
  "level": "2",
  "url": "sec-chapter6.html#def-standardizing",
  "type": "Definition",
  "number": "73",
  "title": "",
  "body": "  To standardize a variable, subtract its mean and then divide the difference by the standard deviation:   Standardizing (also called finding the -value) allows measuring variables with different means and\/or standard deviations on a single scale.  A -value tells us the number of standard deviations that the original value is to the right or left of the mean.   If is positive, the original value is to the right of the mean.    If is negative, the original value is to the left of the mean.      "
},
{
  "id": "subsec-normal-dist-8",
  "level": "2",
  "url": "sec-chapter6.html#subsec-normal-dist-8",
  "type": "Example",
  "number": "74",
  "title": "Standardizing Returns from Mutual Funds.",
  "body": " Standardizing Returns from Mutual Funds  The annual returns for 30 mutual funds are included in the file Standardizing.xlsx. [insert Excel file]  Calculate the mean and standard deviation of each annual return and then use the standardizing formula to calculate the corresponding Z-value.  Objective: To use Excel® to standardize annual returns of various mutual funds.  "
},
{
  "id": "def-cdf",
  "level": "2",
  "url": "sec-chapter6.html#def-cdf",
  "type": "Definition",
  "number": "75",
  "title": "",
  "body": "  A cumulative distribution , , represents the probability that the random variable is less than or equal to :    represents the area under the density function to the left of .   is the area under the density function between and .    "
},
{
  "id": "subsec-normal-dist-11",
  "level": "2",
  "url": "sec-chapter6.html#subsec-normal-dist-11",
  "type": "Note",
  "number": "76",
  "title": "",
  "body": " TRUE (or 1) is used to obtain the cumulative normal probability (which is usually what is required in this class when we're working with continuous distributions).  "
},
{
  "id": "subsec-normal-dist-13",
  "level": "2",
  "url": "sec-chapter6.html#subsec-normal-dist-13",
  "type": "Example",
  "number": "77",
  "title": "Using NORM.DIST to Compute Normal Probabilities.",
  "body": " Using NORM.DIST to Compute Normal Probabilities   The distribution for customer demand (units per month) is normal with mean ( ) = 750 and standard deviation ( ) = 100     Find the probability that demand will be at most 900 units\/month.           Find the probability that demand will exceed 700 units\/month.           Find the probability that demand will be between 700 and 900 units\/month.           What level of demand would be exceeded at most of the time?    This question is asking us to find the such that the probability . (That is, we want to find the point that has an area of 0.9 to the left.)         Check that the Empirical Rule requirement that approximately of the data is within 2 standard deviations.    The mean is , and the standard deviation is , so if we go up and down from the mean by 2 standard deviations, we will be looking at the interval between and .       "
},
{
  "id": "thm-Central-Limit",
  "level": "2",
  "url": "sec-chapter6.html#thm-Central-Limit",
  "type": "Theorem",
  "number": "78",
  "title": "",
  "body": "  In short, the Central Limit Theorem says:  For any population distribution with a sufficiently large sample, the sample means are normally distributed.   "
},
{
  "id": "subsec-central-limit-theorem-10-1",
  "level": "2",
  "url": "sec-chapter6.html#subsec-central-limit-theorem-10-1",
  "type": "Figure",
  "number": "79",
  "title": "",
  "body": " 3Blue1Brown Video: But what is the Central Limit Theorem?    "
},
{
  "id": "def-Binomial",
  "level": "2",
  "url": "sec-chapter6.html#def-Binomial",
  "type": "Definition",
  "number": "80",
  "title": "",
  "body": "  A binomial experiment is a probability experiment possessing the following characteristics:   It has a fixed number of trials, .    Each trial has only two possible outcomes: success or failure.    The probability of success, , and the probability of failure, , are constant.    Each trial is independent of the other trials.     The outcomes of a binomial experiment and the corresponding probabilities of these outcomes are called a binomial distribution .   "
},
{
  "id": "figure-geogebra-binomial-pmf",
  "level": "2",
  "url": "sec-chapter6.html#figure-geogebra-binomial-pmf",
  "type": "Figure",
  "number": "81",
  "title": "",
  "body": " Binomial Distribution - Interactive (Made in GeoGebra by Vivax Solutions)   "
},
{
  "id": "subsec-binomial-9",
  "level": "2",
  "url": "sec-chapter6.html#subsec-binomial-9",
  "type": "Example",
  "number": "82",
  "title": "Computing Binomial Probabilities.",
  "body": " Computing Binomial Probabilities   Suppose 10 individuals receive a telemarking promotion. Each individual has a 0.2 probability of making a purchase. Find the probability that exactly 3 of the 10 individuals make a purchase.    Let .      "
},
{
  "id": "subsec-binomial-10",
  "level": "2",
  "url": "sec-chapter6.html#subsec-binomial-10",
  "type": "Example",
  "number": "83",
  "title": "Binomial Matching Activity.",
  "body": " Binomial Matching Activity  Go to this link to do a matching activity to practice calculating probabilities for binomial distributions: Link to Desmos Binomial Matching Activity (After clicking on the link, you can choose Continue without signing in .)  (Below are the answers to this activity.)      10  A    9  C    8  E    7  F    6  B    5  Q    4  Z    3  P    2  U    1  T      "
},
{
  "id": "subsec-binomial-11",
  "level": "2",
  "url": "sec-chapter6.html#subsec-binomial-11",
  "type": "Example",
  "number": "84",
  "title": "Daily Sales at a Supermarket.",
  "body": " Daily Sales at a Supermarket   Historical data indicate that the amount spent per customer at a supermarket is normally distributed with mean and standard deviation is . If 500 customers shop daily, calculate and for the number of customers who spend at least . Then calculate the probability that at least of all customers spend at least .  [insert Excel file]    [insert answers....]   "
},
{
  "id": "def-Poisson",
  "level": "2",
  "url": "sec-chapter6.html#def-Poisson",
  "type": "Definition",
  "number": "85",
  "title": "",
  "body": "  The Poisson distribution is a discrete distribution. It usually applies to the number of occurrences of an event occurring within a specified period of time or space.  Its possible values are all of the nonnegative integers: 0, 1, 2, and so on there is no upper limit.  Even though there is an infinite number of possible values, this causes no real problems because the probabilities of all sufficiently large values are very close to zero.  The Poisson distribution is characterized by a single parameter, usually labeled (Greek lambda), which must be positive.    is often called a rate arrivals per hour, for example     is both the mean and the variance of the Poisson distribution           "
},
{
  "id": "subsec-poisson-exponential-8",
  "level": "2",
  "url": "sec-chapter6.html#subsec-poisson-exponential-8",
  "type": "Example",
  "number": "86",
  "title": "Managing TV Inventory.",
  "body": " Managing TV Inventory  A department store needs to decide on an inventory policy for stocking TVs.  Monthly demand varies randomly, with a historical average of 17 TVs sold per month.   Objective: To model the probability distribution of monthly demand for plasma screen TVs with a Poisson distribution.  Let be the demand in a given month, with the historical average demand per month being .  [insert Excel file]  "
},
{
  "id": "subsec-exponential-distribution-2",
  "level": "2",
  "url": "sec-chapter6.html#subsec-exponential-distribution-2",
  "type": "Definition",
  "number": "87",
  "title": "",
  "body": " The exponential probability distribution is a continuous distribution commonly used in business to measure the time between customer arrivals or the time between failures in a business process  The mathematical expression that describes the shape of the curve for the exponential probability distribution is called the exponential probability density function:   Recall the we saw previously when the discrete Poisson distribution was introduced. It is not a coincidence that we are using in both of these distributions. A discrete random variable that follows a Poisson distribution with a mean equal to has a counterpart continuous random variable that follows the exponential distribution with a mean equal to .  (If the number of events occurring during an interval of time has a Poisson distribution, then the time between events is exponentially distributed.)  It is easy to confuse the two -- try to remember that is a countable (discrete) rate while is a measurable (continuous) interval.  A small bit of good news: the standard deviation for an exponential distribution is equal to its mean. That is, .  "
},
{
  "id": "subsec-exponential-distribution-3-2",
  "level": "2",
  "url": "sec-chapter6.html#subsec-exponential-distribution-3-2",
  "type": "Figure",
  "number": "88",
  "title": "",
  "body": " Exponential Distribution powered by Desmos   "
},
{
  "id": "sec-week2-additional-examples",
  "level": "1",
  "url": "sec-week2-additional-examples.html",
  "type": "Section",
  "number": "",
  "title": "Additional Examples",
  "body": " Additional Examples   Personnel Testing   Applicants at a certain company take an assessment as part of the application process. The scores of job applicants are normally distributed with and .  The personnel manager wants to change the existing hiring policy that automatically accepts scores greater than 600 and automatically rejects scores less than 425.  The manager wants to replace the old policy with a new hiring policy that automatically accepts the highest and automatically rejects the lowest of applicants.  Determine test scores that would be used to accept or reject job applicants under this proposed new policy.    For the automatic acceptance cutoff, we're looking for the test score that has of scores to the right of it. So that means that the area to the left is (since the total area under the curve needs to be ).  So to find the cutoff score for automatic acceptance, we'll calculate NORM.INV(.85,525,55), which is approximately 582. So a test score of at least 582 will lead to automatic acceptance under this new proposed policy.    Personnel Testing Automatically Accept Normal Distribution powered by Desmos     For the automatic rejection cutoff, we're looking for the test score that has of scores to the left of it.  So to find the cutoff score for automatic rejection, we'll calculate NORM.INV(.10,525,55), which is approximately 455. So a test score of less than 455 will lead to automatic rejection under this new proposed policy.    Personnel Testing Automatic Rejection Normal Distribution powered by Desmos        Quality Control at PaperStock   The fiber content of a typical 1000-square-foot roll produced at the PaperStock Company manufacturing facility varies according to a distribution.  At this facility, a given roll of paper must be rejected if its actual fiber content is less than 19.8 pounds or greater than 20.3 pounds.  The variability in fiber content is pounds when the process is good but increases to pounds when the machine goes bad .   Objective: To determine the machine settings that produce paper of acceptable quality at PaperStock Company.  Calculate the probability that a given roll is rejected for a setting of when the machine is good and when it is bad .    If the machine is good , then the probability a given roll is rejected is equal to     Fiber Content Normal Distribution powered by Desmos     If the machine is bad , then the probability a given roll is rejected is equal to     Fiber Content Normal Distribution powered by Desmos        Overbooking by Airlines   We want to assess the benefits and drawbacks of airline overbooking.  An airline has a flight with 200 seats, and they sold 215 tickets for the flight. Calculate the probability that:   more than 205 passengers show up    more than 200 passengers show up    at least 195 seats are filled    at least 190 seats are filled   Assume that the no-show rate is . (That is, assume that each ticketed passenger shows up with probability 0.90.)  Use the BINOM.DIST function in Excel to determine the probabilities.  (If you finish this, try calculating these probabilities to see what happens if they overbook by more or less tickets than they did here.)         "
},
{
  "id": "sec-week2-additional-examples-2",
  "level": "2",
  "url": "sec-week2-additional-examples.html#sec-week2-additional-examples-2",
  "type": "Example",
  "number": "89",
  "title": "Personnel Testing.",
  "body": " Personnel Testing   Applicants at a certain company take an assessment as part of the application process. The scores of job applicants are normally distributed with and .  The personnel manager wants to change the existing hiring policy that automatically accepts scores greater than 600 and automatically rejects scores less than 425.  The manager wants to replace the old policy with a new hiring policy that automatically accepts the highest and automatically rejects the lowest of applicants.  Determine test scores that would be used to accept or reject job applicants under this proposed new policy.    For the automatic acceptance cutoff, we're looking for the test score that has of scores to the right of it. So that means that the area to the left is (since the total area under the curve needs to be ).  So to find the cutoff score for automatic acceptance, we'll calculate NORM.INV(.85,525,55), which is approximately 582. So a test score of at least 582 will lead to automatic acceptance under this new proposed policy.    Personnel Testing Automatically Accept Normal Distribution powered by Desmos     For the automatic rejection cutoff, we're looking for the test score that has of scores to the left of it.  So to find the cutoff score for automatic rejection, we'll calculate NORM.INV(.10,525,55), which is approximately 455. So a test score of less than 455 will lead to automatic rejection under this new proposed policy.    Personnel Testing Automatic Rejection Normal Distribution powered by Desmos      "
},
{
  "id": "sec-week2-additional-examples-3",
  "level": "2",
  "url": "sec-week2-additional-examples.html#sec-week2-additional-examples-3",
  "type": "Example",
  "number": "92",
  "title": "Quality Control at PaperStock.",
  "body": " Quality Control at PaperStock   The fiber content of a typical 1000-square-foot roll produced at the PaperStock Company manufacturing facility varies according to a distribution.  At this facility, a given roll of paper must be rejected if its actual fiber content is less than 19.8 pounds or greater than 20.3 pounds.  The variability in fiber content is pounds when the process is good but increases to pounds when the machine goes bad .   Objective: To determine the machine settings that produce paper of acceptable quality at PaperStock Company.  Calculate the probability that a given roll is rejected for a setting of when the machine is good and when it is bad .    If the machine is good , then the probability a given roll is rejected is equal to     Fiber Content Normal Distribution powered by Desmos     If the machine is bad , then the probability a given roll is rejected is equal to     Fiber Content Normal Distribution powered by Desmos      "
},
{
  "id": "sec-week2-additional-examples-4",
  "level": "2",
  "url": "sec-week2-additional-examples.html#sec-week2-additional-examples-4",
  "type": "Example",
  "number": "95",
  "title": "Overbooking by Airlines.",
  "body": " Overbooking by Airlines   We want to assess the benefits and drawbacks of airline overbooking.  An airline has a flight with 200 seats, and they sold 215 tickets for the flight. Calculate the probability that:   more than 205 passengers show up    more than 200 passengers show up    at least 195 seats are filled    at least 190 seats are filled   Assume that the no-show rate is . (That is, assume that each ticketed passenger shows up with probability 0.90.)  Use the BINOM.DIST function in Excel to determine the probabilities.  (If you finish this, try calculating these probabilities to see what happens if they overbook by more or less tickets than they did here.)        "
},
{
  "id": "sec-chapter8",
  "level": "1",
  "url": "sec-chapter8.html",
  "type": "Section",
  "number": "",
  "title": "Chapter 8:  Statistical Inference",
  "body": " Chapter 8: Statistical Inference   Our goal is to use a sample to understand what we can confidently say about a population (even without data for the whole population).  We're going to start by talking about some ways to (strategically) obtain a sample, and then we'll talk about how we can use the sample to say something about the population.    Random Sampling  Different types of sampling schemes have differenct properties, and there is typically a trade-off between cost and accuracy. Some sampling schemes are cheaper and easier to administer, whereas others are more costly but provide more accurate information.  We're going to discuss two types of sampling (but there are others that are commonly used).   Simple Random Sampling    Stratified Sampling       A simple random sample of size is one where each possible sample of size has the same chance of being chosen.  Simple random samples are used infrequently used in real applications. There are several reasons for this:   Simple random sampling requires that all sampling units be identified prior to sampling. Sometimes this is infeasible.    Simple random sampling can result in underrepresentation or overrepresentation of certain segments of the population.         Suppose various subpopulations can be identified within the total population. These subpopulations are called strata.  Instead of taking a simple random sample from the entire population, with stratified sampling we select a simple random sample from each stratum separately.  The key to using stratified sampling effectively is selecting the appropriate strata. What is appropriate depends on the company's objectives and its product.       Sampling Distributions  We're going to start by estimating the mean of a quantitative variable, . The way we'll do this is by   calculating the sample mean, , from a sample, and    using to estimate .     In this case,    is the point estimate of the unknown parameter, .    The sampling error is the absolute difference between the point estimate and the unknown parameter .     When we discussed the Central Limit Theorem, we saw that there are three important properties that describe the distribution of sample means:     The sampling distribution of the mean of a random variable drawn from any population is approximately normal for sufficiently large sample size. The larger the sample size, the more closely the sample distribution resembles a normal distribution.    The mean of the sample means will be the same as the population mean; that is, .    The standard deviation of the sample means will be smaller than the standard deviation of the population; specifically,        The Central Limit Theorem   For any population distribution with mean and standard deviation , the sampling distribution of the sample mean is approximately normal (for ) with mean and standard deviation , and the approximation improves as increases.    If we don't know (the population mean), then we usually don't know (the population standard deviation). So we replace with (the sample standard deviation) since that is a value we can calculate using our sample data.  When we replace with , then the sampling distribution is no longer normal, and instead, it follows something called the t-distribution .    T-Distribution  The larger critical values come from the Student's -distribution developed in 1908 by an Irish brewing employee, William S. Gosset. He was a Guinness Brewery employee researching new methods of manufacturing ale. He needed a distribution that could be used with small samples. Employees were not allowed to publish research results, so he published under the pseudonym, Student .  The key properties of the Student's -Distribution:   It is symmetric around the mean (which is 0 just like the standard normal distribution) and mound-shaped (similar to bell-shaped).    It is a family of curves based on the concept of degrees of freedom (df) , which refer to the number of values that are free to vary. As the degrees of freedom increases, the shape of the -distribution becomes similar to the normal distribution.  When dealing with the sample mean, .    The area under the curve is equal to .    The -distribution is flatter and wider than the normal distribution. This means that the critical score for the -distribution is therefore higher than the critical -score for the same confidence level. This results in wider confidence intervals when using the -distribution.      So if we're interested in estimating a population mean, , with a sample size of and unknown standard deviation, , then we replace with , and instead of the formula for shown below, we get the formula for :   The -value is very similar to a typical -value. That is, the -value indicates the number of standard errors by which the sample mean differs from the population mean.  Excel has built-in functions for the -distribution that we will use.  The file included below spells out the possibilites, as shown in the image below.   The top three examples show how to find a given value's probability to the left or right of the distribution.    The bottom three examples show how to find the value with a given probability beyond it in one or both tails of the distribution.     You can refer to this figure (and this Excel file) as often as necessary when you work with the distribution!   Link to Excel file with t distribution calculations:          Left-tail Student's t-Distribution: We will use T.DIST to return a left-tailed probability.   The syntax is given as T.DIST(x,degrees of freedom, 1)        Right-tail Student's t-Distribution: We will use T.DIST.RT to return a right-tailed probability.   The syntax is given as T.DIST.RT(x,degrees of freedom)            T.INV: Left-tailed Inverse of Student's t-Distribution. We will use the T.INV function to return the left-tailed inverse of the t-distribution. (So we'll plug in the area to the left of a t-value and it will return the t-value.)   The syntax is given as T.INV(probability,degrees of freedom)        Two-tailed Student's t-Distribution: We will use T.DIST.2T to find the sum of the right tail and the left tail for a t-distribution with degrees of freedom.   The syntax is given as T.DIST.2T(x,degrees of freedom)        T.INV.2T: Two-tailed Inverse of Student's t-Distribution   The syntax is given as T.INV.2T(probability,degrees of freedom)           Statistical Inference  If I have some sample data and want to use that to try to say something about my population mean, then there are really two things that I might want to do:   Estimate my population mean using my sample mean (confidence interval)    See if I have enough evidence from my sample to make a certain statement about my population mean (hypothesis test)     For example, let's say that I am interested in the average commute time for everyone at UCCS. I take a sample of 50 people, and in my sample, the average commute time was minutes.  There are two things I can do to try to say something confidently about the average commute time for everyone at UCCS:   Confidence interval: I can use my sample mean and tools we've discussed to create a confidence interval , which is an interval around my where I think the true population mean, , lies. So I might be able to create an interval , and I think is somewhere in that interval.    The other thing that I can do is try to make some statement about the population mean based on my sample. In my example above, perhaps someone told me that historically the average commute time was about 15 minutes. But in my recent sample, I got something bigger than 15 mintues. So I think that it's possible that the average has gone up. (It's also possible that I just happened to choose a sample that had a higher commute time than the campus as a whole.) But I could use the that we found, along with tools we've learned to try to see if that sample gives me enough evidence to conclude that minutes. This is called a hypothesis test .       The hypothesis that an analyst is attempting to prove is called the alternative hypothesis , and is often denoted by . (It is also frequently called the research hypothesis .)  The opposite of the alternative hypothesis is called the null hypothesis , and it is denoted by .   It usually represents the current thinking or status quo.    That is, it is usually the accepted theory that the analyst is trying to disprove .     The burden of proof is on the alternative hypothesis.    The null and alternative hypotheses divide all possibilites into two non-overlapping sets, exactly one of which must be true.  In our example above with average commute times at UCCS, our sample mean was , and our hypotheses would be the ones below:        A one-tailed alternative is one that is supported only by evidence in a single direction.    A two-tailed alternative is one that is supported by evidence in either of two directions.     Once hypotheses are set up, we can see whether the test is one-tailed or two-tailed by looking at the inequality in the alternative hypothesis.   One-tailed alternatives are phrased in terms of or     Two-tailed alternatives are phrased in terms of .       There are two approaches when we're doing hypothesis testing:   Critical Value Method    P-value Method          The rejection region is the range of values for a test statistic that cause us to reject .    A critical value is the boundary that separates the rejection region from the rest.    A p-value is the probability of observing a sample statistic at least as extreme as the one selected, assuming is true.         The Logic of Hypothesis Testing  The hypothesis test begins with the assumption that the null hypothesis, , is true. The goal of the process is to determine if there is enough evidence provided by the sample to infer that the alternative hypothesis, , might be true instead.  The null hypothesis can never be accepted. The most we can say is that we do not have enough evidence to reject the null. The only two options are to:   reject the null hypothesis;    fail to reject the null hypothesis.     So how is the decision made to reject or fail to reject within each of our two hypothesis testing methods?      Traditional (Critical Value) Method:   In the traditional method, the decision is made by comparing the test statistic to the critical value(s). When the test statistic falls in the rejection region, the decision is reject the null hypothesis . When the test statistic does not fall in the rejection region, the decision is fail to reject the null hypothesis .     p-value Method:   In the p-value method, the decision is made by comparing the p-value to the significance level. When the p-value is smaller than the significance level, the decision is reject the null hypothesis . When the p-value is greater than or equal to the significance level, the decision is fail to reject the null hypothesis .        Type I and Type II Errors   We might incorrectly reject the null hypothesis when it is true, or we might incorrectly fail to reject the null hypothesis when it is false. These are called Type I and Type II errors.     A Type I error occurs when you incorrectly reject a null hypothesis that is true.    A Type II error occurs when you incorrectly fail to reject a null hypothesis that is false.          Below is a link to a video with some examples of Type I and Type II errors that you can watch if you're interested.  Link to YouTube video       Sigificance Level and Rejection Region  To decide how strong the evidence in favor of the alternative hypothesis must be to reject the null hypothesis, one approach is to prescribe the probability of a Type I error that you are willing to tolerate.  This Type I error probability is usually denoted by and is most commonly set to . (Generally we choose values between for .)  The value of is called the significance level of the test.   Example of a hypothesis test.   Let's assume that we have historical data indicating that the average commute time for everyone at UCCS was 15 minutes. We have a sample of 50 people, and in our sample we get that the average commute time was minutes. (We also get that the sample standard deviation in our sample was .) We want to do the hypothesis test below with a significance level of .       Looking at the alternative hypothesis, we see that this is a one-tail (right-tail) test. So we're going to assume that the null hypothesis is true (so the true population mean is at most 15) and find the probability of getting a sample mean at least as big as .  The test statistic in this case is going to be the -value of our sample mean, assuming the actual population mean is . So the test statistic is   Since this is a right-tailed test, the p-value is the area to the right of this -value. To calculate that, we will use the formula =T.DIST.RT(test stat, 50-1).  If we do these calculations in Excel, we'll get that the p-value is approximately 0.00018. That means that if the null hypothesis is true (and the average commute time is at most 15), then the probability of sampling 50 people and getting an average of 16.3 or bigger is about 0.00018.  That means that if the null hypothesis is true, then it is super unlikely to get a sample like the one we got! Since our cut-off here is , and the p-value is smaller than that cut-off, we want to reject the null hypothesis . This means that we have enough evidence to conclude that the alternative hypothesis is correct . So our sample gives us enough evidence to conclude that the average commute time for everyone at UCCS is longer than 15 minutes.       If : Reject the null, and we have enough evidence to conclude the alternative.    If : Fail to reject the null, and we do NOT have enough evidence to conclude the alternative.         The significance level, , determines the size of the rejection region.    Sample results in the rejection region are called statistically significant at the level.        Significance from p-values  The -value is the probability of seeing a random sample at least as extreme as the observed sample, given that is true.  The smaller the -value, the more evidence there is in favor of .    "
},
{
  "id": "def-simple-random",
  "level": "2",
  "url": "sec-chapter8.html#def-simple-random",
  "type": "Definition",
  "number": "96",
  "title": "",
  "body": "  A simple random sample of size is one where each possible sample of size has the same chance of being chosen.  Simple random samples are used infrequently used in real applications. There are several reasons for this:   Simple random sampling requires that all sampling units be identified prior to sampling. Sometimes this is infeasible.    Simple random sampling can result in underrepresentation or overrepresentation of certain segments of the population.      "
},
{
  "id": "def-stratified",
  "level": "2",
  "url": "sec-chapter8.html#def-stratified",
  "type": "Definition",
  "number": "97",
  "title": "",
  "body": "  Suppose various subpopulations can be identified within the total population. These subpopulations are called strata.  Instead of taking a simple random sample from the entire population, with stratified sampling we select a simple random sample from each stratum separately.  The key to using stratified sampling effectively is selecting the appropriate strata. What is appropriate depends on the company's objectives and its product.    "
},
{
  "id": "thm-central-limit",
  "level": "2",
  "url": "sec-chapter8.html#thm-central-limit",
  "type": "Theorem",
  "number": "98",
  "title": "The Central Limit Theorem.",
  "body": " The Central Limit Theorem   For any population distribution with mean and standard deviation , the sampling distribution of the sample mean is approximately normal (for ) with mean and standard deviation , and the approximation improves as increases.   "
},
{
  "id": "def-hypotheses",
  "level": "2",
  "url": "sec-chapter8.html#def-hypotheses",
  "type": "Definition",
  "number": "99",
  "title": "",
  "body": "  The hypothesis that an analyst is attempting to prove is called the alternative hypothesis , and is often denoted by . (It is also frequently called the research hypothesis .)  The opposite of the alternative hypothesis is called the null hypothesis , and it is denoted by .   It usually represents the current thinking or status quo.    That is, it is usually the accepted theory that the analyst is trying to disprove .     The burden of proof is on the alternative hypothesis.   "
},
{
  "id": "def-tailed-tests",
  "level": "2",
  "url": "sec-chapter8.html#def-tailed-tests",
  "type": "Definition",
  "number": "100",
  "title": "",
  "body": "     A one-tailed alternative is one that is supported only by evidence in a single direction.    A two-tailed alternative is one that is supported by evidence in either of two directions.     Once hypotheses are set up, we can see whether the test is one-tailed or two-tailed by looking at the inequality in the alternative hypothesis.   One-tailed alternatives are phrased in terms of or     Two-tailed alternatives are phrased in terms of .      "
},
{
  "id": "def-hyp-definitions",
  "level": "2",
  "url": "sec-chapter8.html#def-hyp-definitions",
  "type": "Definition",
  "number": "101",
  "title": "",
  "body": "     The rejection region is the range of values for a test statistic that cause us to reject .    A critical value is the boundary that separates the rejection region from the rest.    A p-value is the probability of observing a sample statistic at least as extreme as the one selected, assuming is true.      "
},
{
  "id": "def-types-error",
  "level": "2",
  "url": "sec-chapter8.html#def-types-error",
  "type": "Definition",
  "number": "102",
  "title": "Type I and Type II Errors.",
  "body": " Type I and Type II Errors   We might incorrectly reject the null hypothesis when it is true, or we might incorrectly fail to reject the null hypothesis when it is false. These are called Type I and Type II errors.     A Type I error occurs when you incorrectly reject a null hypothesis that is true.    A Type II error occurs when you incorrectly fail to reject a null hypothesis that is false.         "
},
{
  "id": "subsec-hyp-test-error-2-1",
  "level": "2",
  "url": "sec-chapter8.html#subsec-hyp-test-error-2-1",
  "type": "Figure",
  "number": "103",
  "title": "",
  "body": " Link to YouTube video   "
},
{
  "id": "subsec-Sigificance-Level-and-Rejection-Region-5",
  "level": "2",
  "url": "sec-chapter8.html#subsec-Sigificance-Level-and-Rejection-Region-5",
  "type": "Example",
  "number": "104",
  "title": "Example of a hypothesis test..",
  "body": " Example of a hypothesis test.   Let's assume that we have historical data indicating that the average commute time for everyone at UCCS was 15 minutes. We have a sample of 50 people, and in our sample we get that the average commute time was minutes. (We also get that the sample standard deviation in our sample was .) We want to do the hypothesis test below with a significance level of .       Looking at the alternative hypothesis, we see that this is a one-tail (right-tail) test. So we're going to assume that the null hypothesis is true (so the true population mean is at most 15) and find the probability of getting a sample mean at least as big as .  The test statistic in this case is going to be the -value of our sample mean, assuming the actual population mean is . So the test statistic is   Since this is a right-tailed test, the p-value is the area to the right of this -value. To calculate that, we will use the formula =T.DIST.RT(test stat, 50-1).  If we do these calculations in Excel, we'll get that the p-value is approximately 0.00018. That means that if the null hypothesis is true (and the average commute time is at most 15), then the probability of sampling 50 people and getting an average of 16.3 or bigger is about 0.00018.  That means that if the null hypothesis is true, then it is super unlikely to get a sample like the one we got! Since our cut-off here is , and the p-value is smaller than that cut-off, we want to reject the null hypothesis . This means that we have enough evidence to conclude that the alternative hypothesis is correct . So our sample gives us enough evidence to conclude that the average commute time for everyone at UCCS is longer than 15 minutes.   "
},
{
  "id": "subsec-Sigificance-Level-and-Rejection-Region-7",
  "level": "2",
  "url": "sec-chapter8.html#subsec-Sigificance-Level-and-Rejection-Region-7",
  "type": "Note",
  "number": "105",
  "title": "",
  "body": "    The significance level, , determines the size of the rejection region.    Sample results in the rejection region are called statistically significant at the level.     "
},
{
  "id": "sec-week6-additional-examples",
  "level": "1",
  "url": "sec-week6-additional-examples.html",
  "type": "Section",
  "number": "",
  "title": "Hypothesis Test Examples",
  "body": " Hypothesis Test Examples   We're going to do hypothesis testing and confidence interval estimation for several population parameters:   a mean    the difference between two means    a proportion    the difference between two proportions     The details of the calculations follow a typical pattern described below. However, because the calculations vary depending on the estimated parameter, we have created the following templates:          Steps in a Statistical Hypothesis Test     Define the parameter of interest.    Specify the null hypothesis ( ) and alternative hypothesis ( ).    Specify a sampling experiment and a test statistic that will be used as evidence.    Set an upper limit ( level) on the probability of a Type I error.    Run the experiment and calculate the value of the test statistic.    Calculate the p-value.    State the decision of the test (reject or fail to reject ) and what you can conclude about the population parameter (if anything).    State any necessary assumptions needed for the test results to be valid.       Tails of a hypothesis test     Inference about a Population Mean  We want to say something about a population mean using some sample data.    is the point estimate     is the standard error estimate, and    the distribution with degrees of freedom is the relevant sampling distribution.      Testing a new drug   There is an existing drug that we will call drug A , and the average recovery time for patients taking drug A is 15 days.  There is a new drug called drug B , and we want to investigate patients' recovery time when they take drug B.  The times to recover for 50 randomly selected patients using drug B are listed in column B of the file Drug Comparison.xlsx.      Objective: To test whether patients recover, on average, more quickly when using drug B than when using the existing drug A.    We want to test the hypotheses below, where is the average recovery time for patients taking drug B:      Since the p-value is less than , we reject the null hypothesis and have enough evidence to conclude that the average recovery time for patients taking drug B is less than 15 days.      Inference about the Difference of Two Means  One of the most important applications of statistical inference is the comparison of two population means.  Statisticians call these general types of problems comparison problems .   Comparison problems are among the most important types of problems tackled with statistical methods.     The two main procedures for the comparison of two population means depend upon how the samples have been collected.   In the independent samples case, the samples are collected independently of one another. In this case, we do a two-sample t-test .    In the paired sample (or dependent sample case), the two samples are naturally paired and there is a reasonably large positive correlation between them. In this case we do a paired t-test .      Productivity and Exercise Two-Sample t-Test   Informatrix Software Company installed exercise equipment on site a year ago and wants to know if it has had an effect on productivity.  The company gathered data on a sample of 80 randomly chosen employees: 23 used the exercise facility regularly, 6 exercised regularly elsewhere, and 51 admitted to being nonexercisers. (Data is included in the file below.)     Test to see if the mean productivity rating for the exerciser population ( ) is greater than the mean productivity rating for the nonexerciser population ( ).    We want to do the hypothesis test below:   These hypotheses are equivalent to the ones shown below. (To see that, you can subtract from both sides in the inequalities above.)      Since the p-value is less than , we reject the null hypothesis. So that means that we have enough evidence to conclude that . That is, we have enough evidence to conclude that the mean productivity rating for the exerciser population ( ) is greater than the mean productivity rating for the nonexerciser population ( ).     Sales Presentation Reactions Paired t-Test   Customers rate a sales presentation before receiving additional product information and then the same customers rate the presentation again after receiving the information. The sales presentation ratings are included in the file Sales Presentation Ratings.xlsx:     Objective: To use a paired-sample procedure to test whether there is any difference between the before and after mean presentation ratings.    Let be the average rating of the sales presentations before receiving additional product information, and let be the average rating of the sales presentations after receiving additional product information.  We want to see if there is a difference between and , so we want to do the hypothesis test below:   If we re-write these inequalities as differences, we get the hypotheses below:      We reject the null hypothesis and conclude that sales presentation ratings are, on average, different after receiving the additional product information. We are confident that the mean rating difference is between 1.057 and 2.200.      Inference for Proportions  How often have you heard on the evening news a survey finding such as:   of the public agree with the president's handling of the economy, with a sampling error of plus or minus   Surveys are often used to estimate proportions, such as the proportion of   the public that agrees (or disagrees) with a certain statement    parts that are within specification limits    customer accounts that are at least two months overdue, and many others     The following example illustrates a z-test for a population proportion .   We don't want to confuse the unknown proportion with the -value of the test. They are logically difference concepts, and just happen to both share the letter .    Customer Complaints   The manager of a customer service department estimates that of written complaints have not obtained a satisfactory response within 30 days of the time the letters were first received.  To meet the goal of halving this value to or less, the manager introduces a new process where the complaining customers receive a prompt and courteous form letter that responds to their problem.     With this new process in place, the manager observes a sample proportion of unsatisfied customers of    Objective: To use a test for a proportion to see if the new process of responding to complaint letters results in an acceptably low proportion of unsatisfied customers.  We want to test the hypotheses below, where is the proportion of all complaints that are still unsatisfied after 30 days.        Since the p-value is bigger than , we fail to reject the null hypothesis. That means that we do not have enough evidence to conclude that the proportion of all complaints that are still unsatisfied after 30 days is less than .      Inference about the Difference in Proportions between Two Populations  One of the most common uses of hypothesis testing is to test whether two population proportions are equal.  The following example illustrates a -test for the equality of two population proportions.   Employee Empowerment   ArmCo management at the Midwest plant decided to initiate a number of policies to respond to suggestions from employees who felt ignored by upper management.  To check the policies' effectiveness, they randomly selected 100 employees from their Midwest plant and 300 employees from other plants and asked them to fill out a questionnaire six months after implementing the new policies at the Midwest plant.  The Yes\/No survey contained two questions:   Management at your plant is responsive to employee suggestions for improvements.    Management at your plant is more responsive to suggestions than it used to be.         Objective: For each of the two survey items, test the hypothesis that the proportion of employees at the Midwest plant's who responded Yes to the question is greater than the corresponding proportion of employees from other plants.       Let the Midwest plant be population 1, and the other plants be population 2.   Item 1: In our sample, from the Midwest plant answered Yes on the first question, and from the other plants answered Yes on the first question.  So we want to do the hypothesis test below:   This is equivalent to:   In the Excel file with the solutions linked above, we can see that the p-value for this test is approximately . Since this , we fail to reject the null hypothesis. So we do not have enough evidence to conclude that a higher percentage of employees at the Midwest plant think that management is responsive to employee suggestions for improvements compared to the percentage of employees at other plants.    Item 2: In our sample, from the Midwest plant answered Yes on the second question, and from the other plants answered Yes on the second question.  So we want to do the hypothesis test below:   This is equivalent to:   In the Excel file with the solutions linked above, we can see that the p-value for this test is approximately . Since this , we reject the null hypothesis. So we do have enough evidence to conclude that a higher percentage of employees at the Midwest plant think that management is more responsive to suggestions than it used to be compared to the percentage of employees at other plants.        "
},
{
  "id": "subsec-inference-mean-3",
  "level": "2",
  "url": "sec-week6-additional-examples.html#subsec-inference-mean-3",
  "type": "Example",
  "number": "106",
  "title": "Testing a new drug.",
  "body": " Testing a new drug   There is an existing drug that we will call drug A , and the average recovery time for patients taking drug A is 15 days.  There is a new drug called drug B , and we want to investigate patients' recovery time when they take drug B.  The times to recover for 50 randomly selected patients using drug B are listed in column B of the file Drug Comparison.xlsx.      Objective: To test whether patients recover, on average, more quickly when using drug B than when using the existing drug A.    We want to test the hypotheses below, where is the average recovery time for patients taking drug B:      Since the p-value is less than , we reject the null hypothesis and have enough evidence to conclude that the average recovery time for patients taking drug B is less than 15 days.   "
},
{
  "id": "subsec-inference-two-means-5",
  "level": "2",
  "url": "sec-week6-additional-examples.html#subsec-inference-two-means-5",
  "type": "Example",
  "number": "107",
  "title": "Productivity and Exercise Two-Sample t-Test.",
  "body": " Productivity and Exercise Two-Sample t-Test   Informatrix Software Company installed exercise equipment on site a year ago and wants to know if it has had an effect on productivity.  The company gathered data on a sample of 80 randomly chosen employees: 23 used the exercise facility regularly, 6 exercised regularly elsewhere, and 51 admitted to being nonexercisers. (Data is included in the file below.)     Test to see if the mean productivity rating for the exerciser population ( ) is greater than the mean productivity rating for the nonexerciser population ( ).    We want to do the hypothesis test below:   These hypotheses are equivalent to the ones shown below. (To see that, you can subtract from both sides in the inequalities above.)      Since the p-value is less than , we reject the null hypothesis. So that means that we have enough evidence to conclude that . That is, we have enough evidence to conclude that the mean productivity rating for the exerciser population ( ) is greater than the mean productivity rating for the nonexerciser population ( ).   "
},
{
  "id": "subsec-inference-two-means-6",
  "level": "2",
  "url": "sec-week6-additional-examples.html#subsec-inference-two-means-6",
  "type": "Example",
  "number": "108",
  "title": "Sales Presentation Reactions Paired t-Test.",
  "body": " Sales Presentation Reactions Paired t-Test   Customers rate a sales presentation before receiving additional product information and then the same customers rate the presentation again after receiving the information. The sales presentation ratings are included in the file Sales Presentation Ratings.xlsx:     Objective: To use a paired-sample procedure to test whether there is any difference between the before and after mean presentation ratings.    Let be the average rating of the sales presentations before receiving additional product information, and let be the average rating of the sales presentations after receiving additional product information.  We want to see if there is a difference between and , so we want to do the hypothesis test below:   If we re-write these inequalities as differences, we get the hypotheses below:      We reject the null hypothesis and conclude that sales presentation ratings are, on average, different after receiving the additional product information. We are confident that the mean rating difference is between 1.057 and 2.200.   "
},
{
  "id": "subsec-inference-proportions-6",
  "level": "2",
  "url": "sec-week6-additional-examples.html#subsec-inference-proportions-6",
  "type": "Note",
  "number": "109",
  "title": "",
  "body": " We don't want to confuse the unknown proportion with the -value of the test. They are logically difference concepts, and just happen to both share the letter .  "
},
{
  "id": "subsec-inference-proportions-7",
  "level": "2",
  "url": "sec-week6-additional-examples.html#subsec-inference-proportions-7",
  "type": "Example",
  "number": "110",
  "title": "Customer Complaints.",
  "body": " Customer Complaints   The manager of a customer service department estimates that of written complaints have not obtained a satisfactory response within 30 days of the time the letters were first received.  To meet the goal of halving this value to or less, the manager introduces a new process where the complaining customers receive a prompt and courteous form letter that responds to their problem.     With this new process in place, the manager observes a sample proportion of unsatisfied customers of    Objective: To use a test for a proportion to see if the new process of responding to complaint letters results in an acceptably low proportion of unsatisfied customers.  We want to test the hypotheses below, where is the proportion of all complaints that are still unsatisfied after 30 days.        Since the p-value is bigger than , we fail to reject the null hypothesis. That means that we do not have enough evidence to conclude that the proportion of all complaints that are still unsatisfied after 30 days is less than .   "
},
{
  "id": "subsec-inference-difference-proportions-4",
  "level": "2",
  "url": "sec-week6-additional-examples.html#subsec-inference-difference-proportions-4",
  "type": "Example",
  "number": "111",
  "title": "Employee Empowerment.",
  "body": " Employee Empowerment   ArmCo management at the Midwest plant decided to initiate a number of policies to respond to suggestions from employees who felt ignored by upper management.  To check the policies' effectiveness, they randomly selected 100 employees from their Midwest plant and 300 employees from other plants and asked them to fill out a questionnaire six months after implementing the new policies at the Midwest plant.  The Yes\/No survey contained two questions:   Management at your plant is responsive to employee suggestions for improvements.    Management at your plant is more responsive to suggestions than it used to be.         Objective: For each of the two survey items, test the hypothesis that the proportion of employees at the Midwest plant's who responded Yes to the question is greater than the corresponding proportion of employees from other plants.       Let the Midwest plant be population 1, and the other plants be population 2.   Item 1: In our sample, from the Midwest plant answered Yes on the first question, and from the other plants answered Yes on the first question.  So we want to do the hypothesis test below:   This is equivalent to:   In the Excel file with the solutions linked above, we can see that the p-value for this test is approximately . Since this , we fail to reject the null hypothesis. So we do not have enough evidence to conclude that a higher percentage of employees at the Midwest plant think that management is responsive to employee suggestions for improvements compared to the percentage of employees at other plants.    Item 2: In our sample, from the Midwest plant answered Yes on the second question, and from the other plants answered Yes on the second question.  So we want to do the hypothesis test below:   This is equivalent to:   In the Excel file with the solutions linked above, we can see that the p-value for this test is approximately . Since this , we reject the null hypothesis. So we do have enough evidence to conclude that a higher percentage of employees at the Midwest plant think that management is more responsive to suggestions than it used to be compared to the percentage of employees at other plants.      "
},
{
  "id": "sec-chapter9",
  "level": "1",
  "url": "sec-chapter9.html",
  "type": "Section",
  "number": "",
  "title": "Chapter 9:  Regression Analysis",
  "body": " Chapter 9: Regression Analysis   Introduction to Regression  In every regression study, there is a single variable that we are trying to explain or predict, called the dependent variable, often denoted as .   It is also called the response variable or the target variable.     To help explain or predict the dependent variable, we use one or more explanatory variables, often denoted as etc.   They are also called independent or predictor variables.     There are business applications of regression analysis in so many different areas! Some examples include:   Economics and market analysis: How is demand impacted by price?    Marketing: How does advertising time on TV and radio influence sales?    Operations: Forecasting demand patterns to make production\/inventory decisions    Finance: Forcasting cash flows, interest rates, economic climate, etc.    Accounting: Estimating production costs     Some examples:   How do wages of employees depend on years of experience, years of education, and type of position?    How does the current price of a stock depend on its own past values, as well as the current and past values of a market index?    How does a company's current sales level depend on its current and past advertising levels, the advertising levels of its competitors, and the company's own past sales levels, and the general level of the market?    How does the total cost of producing a batch of items depend on the total quantity of items that have been produced?    How does the selling price of a house depend on such factors as the appraised value of the house, the square footage, the number of bedrooms, and the number of bathrooms?       We're going to deal with\/analyze two types of data:    Cross-sectional data are usually data gathered from approximately the same period of time from a population     Time series data involve one or more variables that are observed at several, usually equally-spaced, points in time.   Time series variables are usually related to their own past values a property called autocorrelation  which adds complications to the analysis.               If there is a single explanatory variable, the analysis is called simple regression .    If there are several explanatory variables, it is called multiple regression .       Regression can be linear ( straight-line relationships) or nonlinear .   When we're modeling relationships in trends in data, we want to create charts to better understand datasets.   For cross-sectional data, use a scatter chart to compare two quantitative variables.    For time series data, use a line chart to see how a value changes over time.       Scatterplots: Graphing Relationships  Drawing scatterplots is a good way to begin regression analysis.  A scatterplot is a graphical plot of two variables, an and a . If there is any relationship between the two variables, it is usually apparent from the scatterplot.      Sales versus Promotions at Pharmex   Pharmex has collected data from 50 randomly selected metropolitan regions to see how effective its advertising and other promotional activities are.     There are two variables: Pharmex's promotional expenditures as a percentage of those of the leading competitor ( Promote ) and Pharmex's sales as a percentage of those of the leading competitor ( Sales ).  Use a scatterplot to examine the relationship between promotional expenditures and sales at Pharmex.    (Note that we haven't included units\/descriptions of these variables in the scatterchart below.)     It looks like large promotional expenditures tend to cause larger values of sales.     Explaining Overhead Costs at Bendrix   A company manufactures various types of parts for automobiles. The manager of the company wants to get a better understanding of overhead costs.  The data file below contains observations of overhead costs, machine hours, and the number of production runs at the company.     We want to use scatterplots to examine the relationships among overhead, machine hours, and production runs at Bendrix.  (Each observation\/row corresponds to a single month.)     Examine scatterplots between each explanatory variable (Machine Hours and Production Runs) and the dependent variable (Overhead).            Create a time-series graph for Overhead to show how it changes over time.       There doesn't appear to be an apparent time series trend or pattern here.      Create a scatterplot showing Production Runs versus Machine Hours.       The scatterplot doesn't indicate a relationship worth pursuing between these two variables.     Scatterplots are useful for detecting behavior that might not be obvious otherwise. These behaviors can include:   Linear versus non-linear relationships    Outliers an observation that valls outside the general pattern of the rest of the data    Unequal variance occurs when variance of the dependent variable ( ) depends on the value of the independent variable (scatterplot has a fan shape)    No relationship       Scatterplots: Linear vs. Nonlinear Relationships     A linear relationship means that the points tend to cluster around a straight line. [insert picture\/example]    The scatterplot below illustrates a non-linear relationship. A straight line is not appropriate for this data. (However, data can be linearized through transformation.)       Scatterplots: Outliers  Scatterplots are especially useful for identifying outliers  observations that fall outside of the general pattern of the rest of the observations.     If an outlier is clearly not a member of the population of interest, it is probably best to delete it from the analysis.    If it isn't clear, run the regression analysis with them and again without them. (If the results are the same in both cases, it is probably best to report them with the outliers included.)       Scatterplots: Unequal Variance  Occasionally, the variance of the dependent variable depends on the value of the explanatory variable.  The image below illustrates an example of unequal variance.   There is a clear upward relationship, but the amount spent varies as salary increases, creating a fan shape.    Unequal variance violates one of the assumptions of linear regression analysis, but there are ways to deal with it.        Scatterplots: No Relationship  A scatterplot can provide one other useful piece of information: It can indicate that there is no relationship between a pair of variables. (At least no relationship worth pursuing.)   This is usually the case when the scatterplot appears as a shapeless swarm of points, as illustrated in the scatterplot below.    If two variables in the plot are the only variables in the dataset, there is no need for further analysis.        Linear Regression  Scatterplots and correlations indicate linear relationships and the strengths of these relationships, but they do not quantify them.  Simple linear regression quantifies the relationship where there is a single explanatory variable ( ).  A simple regression model will be of the form   A regression model with more than one independent variable is called a multiple regression model.  A multiple regression model will be of the form     The regression line will usually not pass through each of the data points. Hence, there is error between the true value of from the data and the value, , predicted by the regression line. This difference is called the residual , .     Regression Line with Error powered by Desmos      Let's look at the regression model below and think about the actual versus the predicted -values.   Regression Line Error powered by Desmos       For , what is the corresponding -value, and what is ?                                      For , what is ?                              The mathematical procedure that is used to find the regression line is the least squares method . The least squares method aims to minimize the total squared error between the values of and . This sum is also called the sum of squares error (SSE) , and is definted by the formula Minimizing the SSE results in the best fitting line through the data points.     Least Squares Visualization (Made in GeoGebra by Ivan Gatewood)  Link to GeoGebra:        Sales vs. Promotions (continued)   Find the least squares line for sales as a function of promotional expenses at Pharmex using both of the following approaches:   Superimpose a trend line on a scatterplot and display the equation of the line on the chart.    Use Excel's built-in INTERCEPT and SLOPE functions.          [insert solutions]     The methods in the example above apply only when there is a single variable.    Sales vs. Promotions (continued) using LINEST function   We can also use Excel's LINEST function to find the regression model. (It is a strange function, and we generally don't recommend it, but it is available for simple or multiple regression.)       [include solutions]      Standard Error of Estimate  The magnitude of the residuals provide a good indication of how useful the regression line is for predicting values from values. Because there are numerous residuals, it is useful to summarize them with a single numerical measure.   This measure is called the standard error of estimate and is denoted by .    It is essentially the standard deviation of the residuals, and is given by this equation:      In general, the standard error of estimate indicates the level of accuracy of predictions made from the regression equation. The smaller it is, the more accurate predictions tend to be.    The Percentage of Variation: R-Square     is an important measure of the goodness of fit of the least squares line.   It is the percentage of variation of the dependent variable explained by the regression.    It always ranges between 0 and 1.    The better the linear fit is, the closer is to 1.    Formula for :     In simple linear regression, is the square of the correlation between and .         Multiple Regression  To obtain improved fits in regression, several explanatory variables could be included in the regression equation. This is the realm of multiple regression .  Graphically, you are no longer fitting a line to a set of points. If there are two explanatory variables, you are fitting a plane to data in three-dimensional space.     The regression equation is still estimated by the least squares method, but it is not practical to do this by hand.    There is a slope term for each explanatory variable in the equation, but the interpretation of these terms is different.    The standard error of estimate and summary measures are almost exactly as in simple regression.    Many types of explanatory variables can be included in the regression equation.     General multiple regression equation: The and the s in the equation are called regression coefficients .    is the -intercept     are the slopes in each direction     Each slope coefficient is the predicted change in when this particular increases by one unit and the other x's in the equation remain constant . This means that the estimates of the s depend on which other s are included in the regression model.   Multiple Regression of Overhead Data   Use the dataset below to estimate and interpret the equation for Overhead when both explanatory variables, Machine Hours and Production Runs, are included in the regression equation. (Use the Regression tool in Excel's built-in Analysis ToolPak add-in.)       [include solutions]    The multiple regression output is very similar to simple regression output.  The standard error of estimate is essentially the standard deviation of residuals, but it is now given by the equation below, where is the number of observations and is the number of explanatory variables:   The value is again the percentage of variation of the dependent variable explained by the combined set of explanatory variables, but it has a serious drawback when we're doing multiple regression. It can only increase when extra explanatory variables are added to an equation. So when we're doing multiple regression, we instead use something called the adjusted .    The adjusted is an alternative measure that adjusts for the number of explanatory variables in the equation.  It is used primarily to monitor whether extra explanatory variables really belong in the equation.   where k is the number of independent variables in the model.    The p-value for each term is for the hypothesis test to see if that coefficient is different than zero. (If the coefficient could be equal to zero, that means that we don't want that variable in our model.)  A low p-value ( ) indicates that you can reject the null hypothesis and conclude the coefficient is non-zero. In other words, a predictor that has a low p-value is likely to be a meaningful addition to your model because changes in the predictor's value are related to changes in the response variable.  Conversely, a larger p-value suggests that changes in the predictor are not associated with changes in the response (and we probably do not want that predictor variable in our model.)    Modeling Possibilities  We are going to examine the following potential candidates as explanatory variables for the inclusion in a multiple regression equation   dummy variables    nonlinear transformations     The techniques in this section provide many alternative approaches to modeling the relationship between a dependent variable and potential explanatory variables.  In many applications, these techniques produce a much better fit than you could obtain without them.    Dummy Variables  Some potential explanatory variables are categorical and cannot be measured on a quantitative scale. However, these categorical variables are often related to the dependent variable, so they need to be included in the regression equation.  The trick is to use dummy variables .   A dummy variable is a variable with possible values of 0 and 1.    It is called a variable or an indicator variable.    It equals 1 if the observation is in a particular category and 0 if it is not.     Categorical variables are used in two situations:   When there are only two categories (example: completed training, did not complete training)    When there are more than two categories (example: quarters)   In this case, multiple dummy variables must be created.        First, you need to create dummy variables for the various categorical variables using IF functions.  Then run a regression analysis.  When a categorical variable has levels, we need to add additional variables to the model.   Don't use any of the original categories (such as Education) that the dummy variables are based on.    Always use one fewer dummy than the number of categories for any categorical variable.      Employee Salaries   The Employee Salaries Excel file provides data for 35. employees. Use multiple regression to predict Salary as a function of Age and MBA.       [insert solutions]      Nonlinear Transformations  We can transform the dependent variable ( ) or any of the independent variables ( ).   The logarithmic transformation is one of the most commonly used transformations as it is easier to interpret. You can use natural log (LN) or log-based 10 to remove skewness from your dependent variable  A learning curve relates the unit of production time (or cost) to the cumulative volume of output since the production process first began.   Empirical studies indicate that production times tend to decrease by a relatively constant percentage every time cumulative output doubles.    This constant is often called the learning rate .      The Learning Curve for Production of a New Product   The sata set below contains the times (in hours) to produce each batch of a new product at a certain company. We want to use a multiplicative regression equation to estimate the learning rate for production time.       [insert solutions]     "
},
{
  "id": "def-cross-sec-time-series",
  "level": "2",
  "url": "sec-chapter9.html#def-cross-sec-time-series",
  "type": "Definition",
  "number": "112",
  "title": "",
  "body": "  We're going to deal with\/analyze two types of data:    Cross-sectional data are usually data gathered from approximately the same period of time from a population     Time series data involve one or more variables that are observed at several, usually equally-spaced, points in time.   Time series variables are usually related to their own past values a property called autocorrelation  which adds complications to the analysis.         "
},
{
  "id": "def-simple-multiple-regression",
  "level": "2",
  "url": "sec-chapter9.html#def-simple-multiple-regression",
  "type": "Definition",
  "number": "113",
  "title": "",
  "body": "     If there is a single explanatory variable, the analysis is called simple regression .    If there are several explanatory variables, it is called multiple regression .      "
},
{
  "id": "subsec-scatterplots-graphing-relationships-5",
  "level": "2",
  "url": "sec-chapter9.html#subsec-scatterplots-graphing-relationships-5",
  "type": "Example",
  "number": "114",
  "title": "Sales versus Promotions at Pharmex.",
  "body": " Sales versus Promotions at Pharmex   Pharmex has collected data from 50 randomly selected metropolitan regions to see how effective its advertising and other promotional activities are.     There are two variables: Pharmex's promotional expenditures as a percentage of those of the leading competitor ( Promote ) and Pharmex's sales as a percentage of those of the leading competitor ( Sales ).  Use a scatterplot to examine the relationship between promotional expenditures and sales at Pharmex.    (Note that we haven't included units\/descriptions of these variables in the scatterchart below.)     It looks like large promotional expenditures tend to cause larger values of sales.   "
},
{
  "id": "subsec-scatterplots-graphing-relationships-6",
  "level": "2",
  "url": "sec-chapter9.html#subsec-scatterplots-graphing-relationships-6",
  "type": "Example",
  "number": "115",
  "title": "Explaining Overhead Costs at Bendrix.",
  "body": " Explaining Overhead Costs at Bendrix   A company manufactures various types of parts for automobiles. The manager of the company wants to get a better understanding of overhead costs.  The data file below contains observations of overhead costs, machine hours, and the number of production runs at the company.     We want to use scatterplots to examine the relationships among overhead, machine hours, and production runs at Bendrix.  (Each observation\/row corresponds to a single month.)     Examine scatterplots between each explanatory variable (Machine Hours and Production Runs) and the dependent variable (Overhead).            Create a time-series graph for Overhead to show how it changes over time.       There doesn't appear to be an apparent time series trend or pattern here.      Create a scatterplot showing Production Runs versus Machine Hours.       The scatterplot doesn't indicate a relationship worth pursuing between these two variables.    "
},
{
  "id": "def-residual",
  "level": "2",
  "url": "sec-chapter9.html#def-residual",
  "type": "Definition",
  "number": "116",
  "title": "",
  "body": "  The regression line will usually not pass through each of the data points. Hence, there is error between the true value of from the data and the value, , predicted by the regression line. This difference is called the residual , .   "
},
{
  "id": "subsec-simple-regression-8",
  "level": "2",
  "url": "sec-chapter9.html#subsec-simple-regression-8",
  "type": "Figure",
  "number": "117",
  "title": "",
  "body": " Regression Line with Error powered by Desmos   "
},
{
  "id": "subsec-simple-regression-9",
  "level": "2",
  "url": "sec-chapter9.html#subsec-simple-regression-9",
  "type": "Example",
  "number": "118",
  "title": "",
  "body": "  Let's look at the regression model below and think about the actual versus the predicted -values.   Regression Line Error powered by Desmos       For , what is the corresponding -value, and what is ?                                      For , what is ?                           "
},
{
  "id": "def-least-squares",
  "level": "2",
  "url": "sec-chapter9.html#def-least-squares",
  "type": "Definition",
  "number": "120",
  "title": "",
  "body": "  The mathematical procedure that is used to find the regression line is the least squares method . The least squares method aims to minimize the total squared error between the values of and . This sum is also called the sum of squares error (SSE) , and is definted by the formula Minimizing the SSE results in the best fitting line through the data points.     Least Squares Visualization (Made in GeoGebra by Ivan Gatewood)  Link to GeoGebra:      "
},
{
  "id": "subsec-simple-regression-11",
  "level": "2",
  "url": "sec-chapter9.html#subsec-simple-regression-11",
  "type": "Example",
  "number": "122",
  "title": "Sales vs. Promotions (continued).",
  "body": " Sales vs. Promotions (continued)   Find the least squares line for sales as a function of promotional expenses at Pharmex using both of the following approaches:   Superimpose a trend line on a scatterplot and display the equation of the line on the chart.    Use Excel's built-in INTERCEPT and SLOPE functions.          [insert solutions]   "
},
{
  "id": "subsec-simple-regression-12",
  "level": "2",
  "url": "sec-chapter9.html#subsec-simple-regression-12",
  "type": "Note",
  "number": "123",
  "title": "",
  "body": " The methods in the example above apply only when there is a single variable.  "
},
{
  "id": "subsec-simple-regression-13",
  "level": "2",
  "url": "sec-chapter9.html#subsec-simple-regression-13",
  "type": "Example",
  "number": "124",
  "title": "Sales vs. Promotions (continued) using LINEST function.",
  "body": " Sales vs. Promotions (continued) using LINEST function   We can also use Excel's LINEST function to find the regression model. (It is a strange function, and we generally don't recommend it, but it is available for simple or multiple regression.)       [include solutions]   "
},
{
  "id": "def-Rsquared",
  "level": "2",
  "url": "sec-chapter9.html#def-Rsquared",
  "type": "Definition",
  "number": "125",
  "title": "",
  "body": "   is an important measure of the goodness of fit of the least squares line.   It is the percentage of variation of the dependent variable explained by the regression.    It always ranges between 0 and 1.    The better the linear fit is, the closer is to 1.    Formula for :     In simple linear regression, is the square of the correlation between and .      "
},
{
  "id": "subsec-multiple-regression-7",
  "level": "2",
  "url": "sec-chapter9.html#subsec-multiple-regression-7",
  "type": "Example",
  "number": "126",
  "title": "Multiple Regression of Overhead Data.",
  "body": " Multiple Regression of Overhead Data   Use the dataset below to estimate and interpret the equation for Overhead when both explanatory variables, Machine Hours and Production Runs, are included in the regression equation. (Use the Regression tool in Excel's built-in Analysis ToolPak add-in.)       [include solutions]   "
},
{
  "id": "def-adjusted-r2",
  "level": "2",
  "url": "sec-chapter9.html#def-adjusted-r2",
  "type": "Definition",
  "number": "127",
  "title": "",
  "body": "  The adjusted is an alternative measure that adjusts for the number of explanatory variables in the equation.  It is used primarily to monitor whether extra explanatory variables really belong in the equation.   where k is the number of independent variables in the model.   "
},
{
  "id": "subsec-dummy-variables-8",
  "level": "2",
  "url": "sec-chapter9.html#subsec-dummy-variables-8",
  "type": "Example",
  "number": "128",
  "title": "Employee Salaries.",
  "body": " Employee Salaries   The Employee Salaries Excel file provides data for 35. employees. Use multiple regression to predict Salary as a function of Age and MBA.       [insert solutions]   "
},
{
  "id": "subsec-nonlinear-transformations-5",
  "level": "2",
  "url": "sec-chapter9.html#subsec-nonlinear-transformations-5",
  "type": "Example",
  "number": "129",
  "title": "The Learning Curve for Production of a New Product.",
  "body": " The Learning Curve for Production of a New Product   The sata set below contains the times (in hours) to produce each batch of a new product at a certain company. We want to use a multiplicative regression equation to estimate the learning rate for production time.       [insert solutions]   "
},
{
  "id": "sec-chapter10",
  "level": "1",
  "url": "sec-chapter10.html",
  "type": "Section",
  "number": "",
  "title": "Chapter 10:  Regression Analysis:  Statistical Inference",
  "body": " Chapter 10: Regression Analysis: Statistical Inference   We previously discussed how to fit a regression equation to the observations in a sample to understand the relationship between a dependent variable and one or more explanatory variables ( 's).  Now we assume that the observations in the sample are drawn from some larger population to address two basic problems:   The population regression model   Infer a population's intercept and slope term(s) from the corresponding sample terms estimated by the regression equation.    Determine which explanatory variables belong in the equation\/model.    Infer whether there is any population regression equation worth pursuing.       Prediction   Predict values of the dependent variable for new observations.          Regression Assumptions: Constant Variance     "
},
{
  "id": "sec-week7-additional-examples",
  "level": "1",
  "url": "sec-week7-additional-examples.html",
  "type": "Section",
  "number": "",
  "title": "Additional Examples",
  "body": " Additional Examples  "
},
{
  "id": "backmatter-2",
  "level": "1",
  "url": "backmatter-2.html",
  "type": "Colophon",
  "number": "",
  "title": "Colophon",
  "body": " This book was authored in PreTeXt .  "
}
]

var ptx_lunr_idx = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('body')
  this.metadataWhitelist = ['position']

  ptx_lunr_docs.forEach(function (doc) {
    this.add(doc)
  }, this)
})
