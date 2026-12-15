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
  "body": " Chapter 2: Describing the Distribution of a Variable   Our goal is to present data in a form that makes sense to people. Tools that are used to do this include:   Graphs: bar charts, pie charts, histograms, scatter charts, and time series graphs    Numerical summary measures: counts, percentages, averages, and measures of volatility    Tables of summary measures: totals, averages, and counts, grouped by categories       Importance of data Visualization   A picture is worth a thousand words    Research shows that the human brain can process visual images much faster than rows of numbers and text        Visual objects have more common (universal) meanings:     In airports, many signs have symbols instead of words       Data visualizations can be an effective way of conveying your ideas       There are four necessary steps in data analysis:     Recognize a problem that needs to be solved.    Gather data to help understand and then solve the problem.    Analyze the data using the tools you will learn. (The analysis can sometimes repeat steps.)    Act on this analysis by changing policies, undertaking initiatives, publishing reports, and so on.       Definitions    A population includes all of the entities of interest in a study (people, households, machines, etc.).  Examples:   All potential voters in a presidential election    All Netflix subscribers    All invoices submitted for Medicare reimbursement by nursing homes     A sample is a subset of the population, often randomly chosen, and preferably representative of the population as a whole.      A data set is usually a rectangular array of data, with variables in columns and observations in rows.  A variable (or field or attribute ) is a characteristic of members of a population, such as height, gender, or salary.  An observation (or case or record ) is a list of all variable values for a single member of a population.     Survey Data  The dataset linked below shows a few of the 30 responses from a questionnaire concerning certain environmental policies.     Variables include age, gender, state, number of children, salary, and opinion.     Include a row that lists variable names    Include a column that shows the index of the observation.           A variable is numeric (or quantitative ) if meaningful arithmetic can be performed on it.  Otherwise, the variable is categorial (or qualitative ).            Data Types   A variable is numeric if meaningful arithmetic can be performed on it. A variable is categorical if descriptive terms, i.e. categories, are used to describe data.  There is also a third data type, a date variable.   Excel stores dates as numbers, but dates are treated differently from typical numbers.     A categorical variable is ordinal if there is a natural ordering of its possible values. If there is no natural ordering, it is nominal .     Numeric or Categorical   Decide if the variable is numeric or categorical.     Age (in years)      numeric      categorical        Zip code      numeric      categorical        State      numeric      categorical        Salary      numeric      categorical        Ordinal or Nominal   The variables below are all categorical. Decide if each of these categorical variables is ordinal or nominal.     the types of vehicles driven by people in an organization      ordinal      nominal        the letter grade earned in a course      ordinal      nominal        marital status      ordinal      nominal        responses to a survey asking how satisfied customers were on a scale to not satisfied to very satisfied       ordinal      nominal         Categorical variables can be coded numerically. A dummy variable is a 0-1 coded variable for a specific category.   It is coded as 1 for all observations in that category, and 0 for all observations not in that category.     A binned (or discretized ) variable corresponds to a numerical variable that has been categorized into discrete categories. (These categories are usually called bins .)         A numeric variable is discrete if it results from a count, such as the number of children.     Continuous variables are based on measured observations and can take on any (possibly positive) real number. (Examples of continous variables are things like weight, height, and salary.)        Continuous variables   Which of the following are continuous values?      number of children someone has      salary      distance from work to home      number of vehicles owned      age      height       Discrete variables   Which of the following are discrete values?      number of iPads sold      number of light bulbs that burned for more than 1000 hours in a quality control program      weight      time      distance      number of hours a light bulb burned before going out      Datasets can also be categorized as cross-sectional or time series:        Cross-sectional data are data on a cross-section of a population at a distinct point in time.     Time series data are data collected over time. (See the example of quarterly revenues below.)     Quarter  Revenue    Q1-2025     Q2-2025     Q3-2025     Q3-2025             Summarizing Categorical Variables   There are only a few possibilites for describing a categorical variable, all based on counting:   Count the number of categories.    Give the categories names.    Count the number of observations in each category. (The resulting counts can be reported as raw coutns or as percentages of totals.)   Once you have the counts, you can display them graphically, usually in a column chart (or potentially something like a pie chart).          Supermarket Sales   The file Supermarket Transactions.xlsx contains over 14,000 transactions made by supermarket customers over a period of approximately two years.     We want to summarize categorical variables in a large dataset like this and create tables and charts like the ones shown in the image below.       Most of the variables in this dataset are categorical. Purchase Date is a date variable, and Children, Units Sold, and Revenue are all numerical. Transaction and Customer ID are only used to identify. All of the other variables are categorical.         Summarizing Numerical Variables  Throughout this discussion of numeric summary measures, we will focus on a Salary variable in the file below.     Using this dataset, we will discuss the following:   Measures of Central Tendency    Minimum, Maximum, Percentiles, and Quartiles    Measures of Variability    Empirical Rules for Interpreting Standard Deviation    Measures of Shape    Numerical Summary Measures in the Status Bar       The mean ( or ) is the most common measure of central tendency and is calculated by summing all the data points and dividing by the size of the data set.     The mean is the sum of the data items divided by the number of items: where represents the sum of all the data items and represents the numbef of items.     The mean of a sample is symbolized by .    The mean of an entire population is symbolized by .        Mean\/Average Salary   Find the mean (or average) salary in the dataset below.       =AVERAGE('Salaries 2022'!D2:D842)=\\$3,940,579      The median is the value in the data set for which half of the observations are higher and half are lower.     To find the median of a group of data items without using Excel,   Arrange the data items in order, from smallest to largest.    If the number of data items is odd, the median is the data item in the middle of the list.    If the number of data items is even, the median is the mean of the two middle data items.         The mode is the data value that occurs most often in a data set. If more than one data value has the highest frequency, then each of these data values is a mode. If there is no data value that occurs most often, then the data set has no mode.  (In many cases where a variable is essentially continuous, the mode might not be very interesting. However, sometimes it may reveal interesting information about our dataset.)     Baseball Salaries  The file Baseball Salaries.xlsx contains data on 841 Major League Baseball (MLB) players in the 2022 season.  [insert file]  There are four variables: the player’s team, name, position, and salary.   Objective: To learn how salaries are distributed across all 2022 MLB players.    Percentiles and Quartiles   If of the items in a distribution are less than a particular data item, we say that the data item is in the th percentile of the distribution.   Quartiles are commonly encountered percentiles. Quartiles divide data sets into four equal parts.    Quartiles Example powered by Desmos    The first, second, and third quartiles in a data set are the values for the th, th, and th percentiles, respectively. They are denoted by , , and .  Note: By definition, the second quartile (50th percentile) is equal to the median.       Measures of Variability      The range is the maximimum value minus the minimum value.    The interquartile range (IQR) is .   The IQR is the range of the middle of the data.    It is less sensitive to extreme values than the range.       The variance is approximately the average of the squared deviations from the mean.    The sample variance is denoted by , and the population variance by .             In Excel, use VAR.S to obtain the sample variance and VAR.P to obtain the population variance.    A funcamental problem with variance is that it is in squared units. (For example, if our variable is , then variance would be in .)       The square root of the variance is the standard deviation , which is the square root of the variance.   The sample standard deviation , denoted by , is the square root of the sample variance.    The population standard deviation , denoted by , is the square root of the population variance.    In Excel, use STDEV.S to find and use STDEV.P to find .             Skewness occurs when there is a lack of symmetry.   A variable can be skewed to the right (or positively skewed ) because of some really large values (e.g., really large baseball salaries)    Or it can be skewed to the left (or negatively skewed ) because of some really small values (e.g. temperature lows in Antarctica).    In Excel, a measure of skewness can be calculated with the SKEW function.        Left-skewed       Symmetric       Right-skewed        How are the mean and median related to each other in each of the following frequency distribution shapes?     symmetric    the mean and median are approximately equal      left-skewed    the median is greater than the mean; potential low outliers pull the mean left      right-skewed    the median is less than the mean; potential high outliers pull the mean right      Statisticians generally use the median instead of the mean when reporting income. Why do you think this is?     The Empirical Rule  The Empirical Rule says that if a distribution follows a bell-shaped, symmetric curve centered around the mean, then we should expect:   approximately of the data to fall within one standard deviation of the mean,    approximately of the data to fall within two standard deviations of the mean, and    approximately of the data to fall within three standard deviations of the mean.       The Empirical Rule (Made in GeoGebra by Kady Schneiter)  Link to GeoGebra:       Empirical Rule     Empirical Rule     Empirical Rule      Charts for Numeric Variables  There are many graphical ways to indicate the distribution of a numerical variable.   For cross-sectional variables:   Histograms     Box plots (also called box-and-whisker plots)        For time series variables:   Time series graphs           A histogram is a chart for showing the distribution of a numerical variable.   It is based on binning the variable that is, dividing it up into discrete categories.    It is a column chart of the counts in the various categories.    A histogram is great for showing the shape of a distribution whether the distribution is symetric or skewed in one direction.       Numerous tools have been developed for creating histograms quickly and easily. For Excel users, these include the following:   Histogram chart in the Statistics Chart group    Histogram tool in the Analysis ToolPak       Histogram of 2022 Baseball Salaries  Create a histogram for Salary in the Excel file below using the histogram chart type on the Insert ribbon.     How is the distribution of baseball salaries skewed?    We should get a histogram that looks like the one below. This shows that the baseball salaries are heavily skewed to the right.         A box plot (or box-and-whisker plot) is an alternative type of chart for showing the distribution of a numeric variable.    Side-by-side box plots are very useful for comparing distributions.  Box plots and histograms are complementary ways of displaying the distribution of a numeric variable.  As with histograms, box plots are big picture charts.   Average Rents Boxplot   The Excel file below includes average rent prices in a number of places in Colorado in quarter 3 of 2015. Create a box-and-whisker plot for the average rent prices and identify any outliers.           The only outlier is the value that is approximately , which is the average rent for Boulder\/Broomfield.  Looking at the chart, we can see that:                   The bars \/ whiskers go up\/down to the biggest\/smallest data values that are NOT outliers.  The mean is shown in the middle of the box . (It might be hard to see the label.) Here, the mean is approximately .  Since the mean is bigger than the median, this is right-skewed .     Box Plot of 2022 Baseball Salaries  Let's use the 2022 baseball salaries Excel file again:     To create a box plot of the 2018 baseball salaries in Excel, follow these steps:   select the entire Salary column    click the histogram chart type on the Insert ribbon    select the Box and Whisker chart.     Once you've created the chart, use this chart to decide how the distribution is skewed.   The chart should look like this:      The mean is much larger than the median, and so this distribution is right-skewed. (This is the same conclusion we came to from the histogram of this variable.)    There are many outliers on the high side.    There is virtually no whisker extending from the low side of the box.        "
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
  "body": " Survey Data  The dataset linked below shows a few of the 30 responses from a questionnaire concerning certain environmental policies.     Variables include age, gender, state, number of children, salary, and opinion.     Include a row that lists variable names    Include a column that shows the index of the observation.     "
},
{
  "id": "def-data-types",
  "level": "2",
  "url": "sec-chapter2.html#def-data-types",
  "type": "Definition",
  "number": "4",
  "title": "",
  "body": "     A variable is numeric (or quantitative ) if meaningful arithmetic can be performed on it.  Otherwise, the variable is categorial (or qualitative ).          "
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
  "body": " Mean\/Average Salary   Find the mean (or average) salary in the dataset below.       =AVERAGE('Salaries 2022'!D2:D842)=\\$3,940,579   "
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
  "body": " Baseball Salaries  The file Baseball Salaries.xlsx contains data on 841 Major League Baseball (MLB) players in the 2022 season.  [insert file]  There are four variables: the player’s team, name, position, and salary.   Objective: To learn how salaries are distributed across all 2022 MLB players.  "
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
  "type": "Example",
  "number": "29",
  "title": "Empirical Rule.",
  "body": " Empirical Rule   "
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
  "id": "def-histogram",
  "level": "2",
  "url": "sec-chapter2.html#def-histogram",
  "type": "Definition",
  "number": "32",
  "title": "",
  "body": "  A histogram is a chart for showing the distribution of a numerical variable.   It is based on binning the variable that is, dividing it up into discrete categories.    It is a column chart of the counts in the various categories.    A histogram is great for showing the shape of a distribution whether the distribution is symetric or skewed in one direction.      "
},
{
  "id": "subsec-charts-numeric-5",
  "level": "2",
  "url": "sec-chapter2.html#subsec-charts-numeric-5",
  "type": "Example",
  "number": "33",
  "title": "",
  "body": "  Histogram of 2022 Baseball Salaries  Create a histogram for Salary in the Excel file below using the histogram chart type on the Insert ribbon.     How is the distribution of baseball salaries skewed?    We should get a histogram that looks like the one below. This shows that the baseball salaries are heavily skewed to the right.      "
},
{
  "id": "def-boxplot",
  "level": "2",
  "url": "sec-chapter2.html#def-boxplot",
  "type": "Definition",
  "number": "34",
  "title": "",
  "body": "  A box plot (or box-and-whisker plot) is an alternative type of chart for showing the distribution of a numeric variable.   "
},
{
  "id": "subsec-charts-numeric-10",
  "level": "2",
  "url": "sec-chapter2.html#subsec-charts-numeric-10",
  "type": "Example",
  "number": "35",
  "title": "Average Rents Boxplot.",
  "body": " Average Rents Boxplot   The Excel file below includes average rent prices in a number of places in Colorado in quarter 3 of 2015. Create a box-and-whisker plot for the average rent prices and identify any outliers.           The only outlier is the value that is approximately , which is the average rent for Boulder\/Broomfield.  Looking at the chart, we can see that:                   The bars \/ whiskers go up\/down to the biggest\/smallest data values that are NOT outliers.  The mean is shown in the middle of the box . (It might be hard to see the label.) Here, the mean is approximately .  Since the mean is bigger than the median, this is right-skewed .   "
},
{
  "id": "subsec-charts-numeric-11",
  "level": "2",
  "url": "sec-chapter2.html#subsec-charts-numeric-11",
  "type": "Example",
  "number": "36",
  "title": "Box Plot of 2022 Baseball Salaries.",
  "body": " Box Plot of 2022 Baseball Salaries  Let's use the 2022 baseball salaries Excel file again:     To create a box plot of the 2018 baseball salaries in Excel, follow these steps:   select the entire Salary column    click the histogram chart type on the Insert ribbon    select the Box and Whisker chart.     Once you've created the chart, use this chart to decide how the distribution is skewed.   The chart should look like this:      The mean is much larger than the median, and so this distribution is right-skewed. (This is the same conclusion we came to from the histogram of this variable.)    There are many outliers on the high side.    There is virtually no whisker extending from the low side of the box.      "
},
{
  "id": "sec-chapter3",
  "level": "1",
  "url": "sec-chapter3.html",
  "type": "Section",
  "number": "",
  "title": "Chapter 3:  Finding Relationships among Variables",
  "body": " Chapter 3: Finding Relationships among Variables   Relationships between Categorical Variables    definition of crosstabs\/contingency table....     Relationship between [insert and insert]  Insert an Excel example creating a contingency table.     Relationships between Categorical Variables and a Numerical Variable  ...comparison problem....   Baseball Salaries  The file Baseball Salaries 2022 Extra.xlsx contains several extra categorical variables in addition to the salary data examined in the previous chapter.   Position (Pitcher, Catcher, 1st-3rd Baseman, Des. Hitter, Shortstop or Outfielder)    Pitcher    League (American or National)    Division (National West, American East, etc.)    Yankees (if the team is the New York Yankees)    Playoff 2021 Team (if the team made it to the 2021 playoffs)    World Series 2021 Team (if the team made it to the 2021 World Series)      Objective: To break down baseball salaries by various categorical variables.     Relationships between Numeric Variables         Golf Statistics on the PGA tour  We imported 2003–2017 yearly statistics on the top 200 Professional Golf Association (PGA) Tour golf players into the file Golf Stats.xlsx.  The file includes yearly observations including age, earnings, events played, rounds played, 36-hole cuts made, top 10s, wins, statistics about efficiency in the various parts of the game (driving, putting, greens in regulation (GIR), and sand saves), as well as about hole scores (eagles, birdies, pars, and bogies.)   Objective: To use scatterplots in search of relationships in the golf data.  We want to explore possible relationships in the data by answering these questions:   Do younger players play more events?    Are earnings related to age?    Which is most strongly related to earnings: driving, putting, or greens in regulation?    Do the answers to these questions remain the same from year to year?            ....insert example of adding trend line to scatterplot.....         Golf Statistics (Continued)  In the previous subsection, you saw how relationships between several of the golf variables can be detected with scatterplots.  Build a correlation table of each pair of golf variables using Excel's functions CORREL and INDIRECT. Follow these steps:   Select all columns of variables to be correlated, including their variable names in the top row, and create range names with the Create from Selection button on the Formulas ribbon.    Copy variable names to the top row and left column of your correlation table.    Create a copyable formula involving the CORREL and INDIRECT functions to calculate all correlations in the table.       "
},
{
  "id": "def-crosstabs",
  "level": "2",
  "url": "sec-chapter3.html#def-crosstabs",
  "type": "Definition",
  "number": "37",
  "title": "",
  "body": "  definition of crosstabs\/contingency table....   "
},
{
  "id": "subsec-relationships-categorical-3",
  "level": "2",
  "url": "sec-chapter3.html#subsec-relationships-categorical-3",
  "type": "Example",
  "number": "38",
  "title": "Relationship between [insert and insert].",
  "body": " Relationship between [insert and insert]  Insert an Excel example creating a contingency table.  "
},
{
  "id": "subsec-relationships-categorical-numerical-3",
  "level": "2",
  "url": "sec-chapter3.html#subsec-relationships-categorical-numerical-3",
  "type": "Example",
  "number": "39",
  "title": "Baseball Salaries.",
  "body": " Baseball Salaries  The file Baseball Salaries 2022 Extra.xlsx contains several extra categorical variables in addition to the salary data examined in the previous chapter.   Position (Pitcher, Catcher, 1st-3rd Baseman, Des. Hitter, Shortstop or Outfielder)    Pitcher    League (American or National)    Division (National West, American East, etc.)    Yankees (if the team is the New York Yankees)    Playoff 2021 Team (if the team made it to the 2021 playoffs)    World Series 2021 Team (if the team made it to the 2021 World Series)      Objective: To break down baseball salaries by various categorical variables.  "
},
{
  "id": "def-scatterplot",
  "level": "2",
  "url": "sec-chapter3.html#def-scatterplot",
  "type": "Definition",
  "number": "40",
  "title": "",
  "body": "     "
},
{
  "id": "subsec-relationships-numeric-3",
  "level": "2",
  "url": "sec-chapter3.html#subsec-relationships-numeric-3",
  "type": "Example",
  "number": "41",
  "title": "Golf Statistics on the PGA tour.",
  "body": " Golf Statistics on the PGA tour  We imported 2003–2017 yearly statistics on the top 200 Professional Golf Association (PGA) Tour golf players into the file Golf Stats.xlsx.  The file includes yearly observations including age, earnings, events played, rounds played, 36-hole cuts made, top 10s, wins, statistics about efficiency in the various parts of the game (driving, putting, greens in regulation (GIR), and sand saves), as well as about hole scores (eagles, birdies, pars, and bogies.)   Objective: To use scatterplots in search of relationships in the golf data.  We want to explore possible relationships in the data by answering these questions:   Do younger players play more events?    Are earnings related to age?    Which is most strongly related to earnings: driving, putting, or greens in regulation?    Do the answers to these questions remain the same from year to year?     "
},
{
  "id": "def-trend-lines",
  "level": "2",
  "url": "sec-chapter3.html#def-trend-lines",
  "type": "Definition",
  "number": "42",
  "title": "",
  "body": "     "
},
{
  "id": "subsec-relationships-numeric-5",
  "level": "2",
  "url": "sec-chapter3.html#subsec-relationships-numeric-5",
  "type": "Example",
  "number": "43",
  "title": "",
  "body": "....insert example of adding trend line to scatterplot..... "
},
{
  "id": "def-correlation-covariance",
  "level": "2",
  "url": "sec-chapter3.html#def-correlation-covariance",
  "type": "Definition",
  "number": "44",
  "title": "",
  "body": "     "
},
{
  "id": "subsec-relationships-numeric-7",
  "level": "2",
  "url": "sec-chapter3.html#subsec-relationships-numeric-7",
  "type": "Example",
  "number": "45",
  "title": "Golf Statistics (Continued).",
  "body": " Golf Statistics (Continued)  In the previous subsection, you saw how relationships between several of the golf variables can be detected with scatterplots.  Build a correlation table of each pair of golf variables using Excel's functions CORREL and INDIRECT. Follow these steps:   Select all columns of variables to be correlated, including their variable names in the top row, and create range names with the Create from Selection button on the Formulas ribbon.    Copy variable names to the top row and left column of your correlation table.    Create a copyable formula involving the CORREL and INDIRECT functions to calculate all correlations in the table.     "
},
{
  "id": "sec-week1-additional-examples",
  "level": "1",
  "url": "sec-week1-additional-examples.html",
  "type": "Section",
  "number": "",
  "title": "Additional Examples",
  "body": " Additional Examples   Gasoline Prices  The file P02_50.xlsx contains the average price of gasoline in each of the 50 states for each of several years. (Note: You will need to manipulate the data to some extent before performing the analyses requested below.)  [insert Excel file]    Compare the distributions of gasoline price data (one for each year) across states. Specifically, did the mean and standard deviation of these distributions change over time? If so, how do you explain the trends?      In which regions of the country did gasoline prices change the most?      In which regions of the country did gasoline prices remain relatively stable?      Alcohol Sales  The file P03_14.xlsx contains monthly sales (in millions of dollars) of beer, wine, and liquor. The data have not been seasonally adjusted, so there might be seasonal patterns that can be discovered.  [insert Excel file]    reate a new Month Name variable with values Jan, Feb, and so on. (Use Excel’s MONTH function and then a lookup table.)      Create side-by-side box plots of Total Sales broken down by Month Name. Is there any evidence of differences across months for either the level of sales or the variability of sales?     "
},
{
  "id": "sec-week1-additional-examples-2",
  "level": "2",
  "url": "sec-week1-additional-examples.html#sec-week1-additional-examples-2",
  "type": "Example",
  "number": "46",
  "title": "Gasoline Prices.",
  "body": " Gasoline Prices  The file P02_50.xlsx contains the average price of gasoline in each of the 50 states for each of several years. (Note: You will need to manipulate the data to some extent before performing the analyses requested below.)  [insert Excel file]    Compare the distributions of gasoline price data (one for each year) across states. Specifically, did the mean and standard deviation of these distributions change over time? If so, how do you explain the trends?      In which regions of the country did gasoline prices change the most?      In which regions of the country did gasoline prices remain relatively stable?    "
},
{
  "id": "sec-week1-additional-examples-3",
  "level": "2",
  "url": "sec-week1-additional-examples.html#sec-week1-additional-examples-3",
  "type": "Example",
  "number": "47",
  "title": "Alcohol Sales.",
  "body": " Alcohol Sales  The file P03_14.xlsx contains monthly sales (in millions of dollars) of beer, wine, and liquor. The data have not been seasonally adjusted, so there might be seasonal patterns that can be discovered.  [insert Excel file]    reate a new Month Name variable with values Jan, Feb, and so on. (Use Excel’s MONTH function and then a lookup table.)      Create side-by-side box plots of Total Sales broken down by Month Name. Is there any evidence of differences across months for either the level of sales or the variability of sales?    "
},
{
  "id": "sec-chapter6",
  "level": "1",
  "url": "sec-chapter6.html",
  "type": "Section",
  "number": "",
  "title": "Chapter 6",
  "body": " Chapter 6   Probability   Market Return  An investor believes there are five possible outcomes for the national economy in the coming year.     Economic outcome  Probability  Market return    Rapid Expansion  0.12     Moderate Expansion  0.40     No Growth  0.25     Moderate Contraction  0.15     Serious Contraction  0.08      For each outcome, the investor has estimated the market return and assessed the related probability.  Compute the mean, variance, and standard deviation of the probability distribution of the market return for the coming year.  (We'll compute the summary measures using the function SUMPRODUCT in Excel.)  [insert Excel file]     Discrete and Continuous Random Variables    Continuous Distributions and Density Functions    The Normal Distribution   Standardizing Returns from Mutual Funds  The annual returns for 30 mutual funds are included in the file Standardizing.xlsx. [insert Excel file]  Calculate the mean and standard deviation of each annual return and then use the standardizing formula to calculate the corresponding Z-value.  Objective: To use Excel® to standardize annual returns of various mutual funds.    Using NORM.DIST to Compute Normal Probabilities  The distribution for customer demand (units per month) is normal with mean ( ) = 750 and standard deviation ( ) = 100    Find the probability that demand will be at most 900 units\/month.           Find the probability that demand will exceed 700 units\/month.           Find the probability that demand will be between 700 and 900 units\/month.           What level of demand would be exceeded at most of the time?    This question is asking us to find the such that the probability . (That is, we want to find the point that has an area of 0.9 to the left.)          The Probability Distribution of a Random Variable    The Binomial Distribution   Computing Binomial Probabilities   Suppose 10 individuals receive a telemarking promotion. Each individual has a 0.2 probability of making a purchase. Find the probability that exactly 3 of the 10 individuals make a purchase.    Let .      [insert stuff about TRUE\/FALSE for discrete distributions like this in Excel]  Daily Sales at a Supermarket  Historical data indicate that the amount spent per customer at a supermarket is normally distributed with mean and standard deviation is . If 500 customers shop daily, calculate and for the number of customers who spend at least . Then calculate the probability that at least of all customers spend at least .  [insert Excel file]     The Poisson and Exponential Distributions   Managin TV Inventory  A department store needs to decide on an inventory policy for stocking TVs.  Monthly demand varies randomly, with a historical average of 17 TVs sold per month.   Objective: To model the probability distribution of monthly demand for plasma screen TVs with a Poisson distribution.  Let be the demand in a given month, with the historical average demand per month being .  [insert Excel file]    "
},
{
  "id": "subsec-probability-2",
  "level": "2",
  "url": "sec-chapter6.html#subsec-probability-2",
  "type": "Example",
  "number": "48",
  "title": "Market Return.",
  "body": " Market Return  An investor believes there are five possible outcomes for the national economy in the coming year.     Economic outcome  Probability  Market return    Rapid Expansion  0.12     Moderate Expansion  0.40     No Growth  0.25     Moderate Contraction  0.15     Serious Contraction  0.08      For each outcome, the investor has estimated the market return and assessed the related probability.  Compute the mean, variance, and standard deviation of the probability distribution of the market return for the coming year.  (We'll compute the summary measures using the function SUMPRODUCT in Excel.)  [insert Excel file]  "
},
{
  "id": "subsec-normal-dist-2",
  "level": "2",
  "url": "sec-chapter6.html#subsec-normal-dist-2",
  "type": "Example",
  "number": "49",
  "title": "Standardizing Returns from Mutual Funds.",
  "body": " Standardizing Returns from Mutual Funds  The annual returns for 30 mutual funds are included in the file Standardizing.xlsx. [insert Excel file]  Calculate the mean and standard deviation of each annual return and then use the standardizing formula to calculate the corresponding Z-value.  Objective: To use Excel® to standardize annual returns of various mutual funds.  "
},
{
  "id": "subsec-normal-dist-3",
  "level": "2",
  "url": "sec-chapter6.html#subsec-normal-dist-3",
  "type": "Example",
  "number": "50",
  "title": "Using NORM.DIST to Compute Normal Probabilities.",
  "body": " Using NORM.DIST to Compute Normal Probabilities  The distribution for customer demand (units per month) is normal with mean ( ) = 750 and standard deviation ( ) = 100    Find the probability that demand will be at most 900 units\/month.           Find the probability that demand will exceed 700 units\/month.           Find the probability that demand will be between 700 and 900 units\/month.           What level of demand would be exceeded at most of the time?    This question is asking us to find the such that the probability . (That is, we want to find the point that has an area of 0.9 to the left.)       "
},
{
  "id": "subsec-binomial-2",
  "level": "2",
  "url": "sec-chapter6.html#subsec-binomial-2",
  "type": "Example",
  "number": "51",
  "title": "Computing Binomial Probabilities.",
  "body": " Computing Binomial Probabilities   Suppose 10 individuals receive a telemarking promotion. Each individual has a 0.2 probability of making a purchase. Find the probability that exactly 3 of the 10 individuals make a purchase.    Let .      "
},
{
  "id": "subsec-binomial-3",
  "level": "2",
  "url": "sec-chapter6.html#subsec-binomial-3",
  "type": "Example",
  "number": "52",
  "title": "Daily Sales at a Supermarket.",
  "body": " Daily Sales at a Supermarket  Historical data indicate that the amount spent per customer at a supermarket is normally distributed with mean and standard deviation is . If 500 customers shop daily, calculate and for the number of customers who spend at least . Then calculate the probability that at least of all customers spend at least .  [insert Excel file]  "
},
{
  "id": "subsec-poisson-exponential-2",
  "level": "2",
  "url": "sec-chapter6.html#subsec-poisson-exponential-2",
  "type": "Example",
  "number": "53",
  "title": "Managin TV Inventory.",
  "body": " Managin TV Inventory  A department store needs to decide on an inventory policy for stocking TVs.  Monthly demand varies randomly, with a historical average of 17 TVs sold per month.   Objective: To model the probability distribution of monthly demand for plasma screen TVs with a Poisson distribution.  Let be the demand in a given month, with the historical average demand per month being .  [insert Excel file]  "
},
{
  "id": "sec-week2-additional-examples",
  "level": "1",
  "url": "sec-week2-additional-examples.html",
  "type": "Section",
  "number": "",
  "title": "Additional Examples",
  "body": " Additional Examples   Personnel Testing  Applicants at a certain company take an assessment as part of the application process. The scores of job applicants are normally distributed with and .  The personnel manager wants to change the existing hiring policy that automatically accepts scores greater than 600 and automatically rejects scores less than 425.  The manager wants to replace the old policy with a new hiring policy that automatically accepts the highest and automatically rejects the lowest of applicants.  Determine test scores that would be used to accept or reject job applicants under this proposed new policy.    Quality Control at PaperStock  The fiber content of a typical 1000-square-foot roll produced at the PaperStock Company manufacturing facility varies according to a distribution.  At this facility, a given roll of paper must be rejected if its actual fiber content is less than 19.8 pounds or greater than 20.3 pounds.  The variability in fiber content is 0.10 pounds when the process is good but increases to 0.15 pounds when the machine goes bad .   Objective: To determine the machine settings that produce paper of acceptable quality at PaperStock Company.  Calculate the probability that a given roll is rejected for a setting of when the machine is good and when it is bad .    Overbooking by Airlines  We want to assess the benefits and drawbacks of airline overbooking.  For a flight with 200 seats, calculate the probability that:   more than 205 passengers show up    more than 200 passengers show up    at least 195 seats are filled    at least 190 seats are filled   Assume that the no-show rate is . (That is, assume that each ticketed passenger shows up with probability 0.90.)  Use the BINOM.DIST function and a data table to determine the probabilities.   "
},
{
  "id": "sec-week2-additional-examples-2",
  "level": "2",
  "url": "sec-week2-additional-examples.html#sec-week2-additional-examples-2",
  "type": "Example",
  "number": "54",
  "title": "Personnel Testing.",
  "body": " Personnel Testing  Applicants at a certain company take an assessment as part of the application process. The scores of job applicants are normally distributed with and .  The personnel manager wants to change the existing hiring policy that automatically accepts scores greater than 600 and automatically rejects scores less than 425.  The manager wants to replace the old policy with a new hiring policy that automatically accepts the highest and automatically rejects the lowest of applicants.  Determine test scores that would be used to accept or reject job applicants under this proposed new policy.  "
},
{
  "id": "sec-week2-additional-examples-3",
  "level": "2",
  "url": "sec-week2-additional-examples.html#sec-week2-additional-examples-3",
  "type": "Example",
  "number": "55",
  "title": "Quality Control at PaperStock.",
  "body": " Quality Control at PaperStock  The fiber content of a typical 1000-square-foot roll produced at the PaperStock Company manufacturing facility varies according to a distribution.  At this facility, a given roll of paper must be rejected if its actual fiber content is less than 19.8 pounds or greater than 20.3 pounds.  The variability in fiber content is 0.10 pounds when the process is good but increases to 0.15 pounds when the machine goes bad .   Objective: To determine the machine settings that produce paper of acceptable quality at PaperStock Company.  Calculate the probability that a given roll is rejected for a setting of when the machine is good and when it is bad .  "
},
{
  "id": "sec-week2-additional-examples-4",
  "level": "2",
  "url": "sec-week2-additional-examples.html#sec-week2-additional-examples-4",
  "type": "Example",
  "number": "56",
  "title": "Overbooking by Airlines.",
  "body": " Overbooking by Airlines  We want to assess the benefits and drawbacks of airline overbooking.  For a flight with 200 seats, calculate the probability that:   more than 205 passengers show up    more than 200 passengers show up    at least 195 seats are filled    at least 190 seats are filled   Assume that the no-show rate is . (That is, assume that each ticketed passenger shows up with probability 0.90.)  Use the BINOM.DIST function and a data table to determine the probabilities.  "
},
{
  "id": "sec-chapter8",
  "level": "1",
  "url": "sec-chapter8.html",
  "type": "Section",
  "number": "",
  "title": "Chapter 8:  Statistical Inference",
  "body": " Chapter 8: Statistical Inference   ....big idea of statistical inference....    Sampling    ...simple random sampling and stratified random sampling....      Sampling Distributions   The Central Limit Theorem   For any population distribution with mean and standard deviation , the sampling distribution of the sample mean is approximately normal (for ) with mean and standard deviation , and the approximation improves as increases.    ....If we don't know (the population mean), then we usually don't know (the population standard deviation). So we replace with (the sample standard deviation) since that is a value we can calculate using our sample data.  When we replace with , then the sampling distribution is no longer normal, and instead, it follows something called the t-distribution .  .....say stuff about the t-distribution........    T-Distribution  Insert Excel file that Mona has....     Left-tail: .......    Right-tail: ......        T.INV: Left-tailed......    two-tailed.....       Statistical Inference  If I have some sample data and want to use that to try to say something about my population mean, then there are really two things that I might want to do:   Estimate my population mean using my sample mean (confidence interval)    See if I have enough evidence from my sample to make a certain statement about my population mean (hypothesis test)     ....include an example about confidence interval vs. hypothesis test....  ....stuff about hypothesis testing....  There are two approaches when we're doing hypothesis testing:   Critical Value Method    P-value Method     .......put stuff in about hypothesis testing.......  Significance from p-values......   Type I and Type II Errors   We might incorrectly reject the null hypothesis when it is true, or we might incorrectly fail to reject the null hypothesis when it is false. These are called Type I and Type II errors.     A Type I error occurs when you incorrectly reject a null hypothesis that is true.    A Type II error occurs when you incorrectly fail to reject a null hypothesis that is false.     ....insert video or image......     Errors in Hypothesis Testing  ....insert an example to decide if it's a type I or type II error....    "
},
{
  "id": "def-sampling",
  "level": "2",
  "url": "sec-chapter8.html#def-sampling",
  "type": "Definition",
  "number": "57",
  "title": "",
  "body": "  ...simple random sampling and stratified random sampling....   "
},
{
  "id": "thm-central-limit",
  "level": "2",
  "url": "sec-chapter8.html#thm-central-limit",
  "type": "Theorem",
  "number": "58",
  "title": "The Central Limit Theorem.",
  "body": " The Central Limit Theorem   For any population distribution with mean and standard deviation , the sampling distribution of the sample mean is approximately normal (for ) with mean and standard deviation , and the approximation improves as increases.   "
},
{
  "id": "def-types-error",
  "level": "2",
  "url": "sec-chapter8.html#def-types-error",
  "type": "Definition",
  "number": "59",
  "title": "Type I and Type II Errors.",
  "body": " Type I and Type II Errors   We might incorrectly reject the null hypothesis when it is true, or we might incorrectly fail to reject the null hypothesis when it is false. These are called Type I and Type II errors.     A Type I error occurs when you incorrectly reject a null hypothesis that is true.    A Type II error occurs when you incorrectly fail to reject a null hypothesis that is false.     ....insert video or image......   "
},
{
  "id": "subsec-statistical-inference-9",
  "level": "2",
  "url": "sec-chapter8.html#subsec-statistical-inference-9",
  "type": "Example",
  "number": "60",
  "title": "Errors in Hypothesis Testing.",
  "body": " Errors in Hypothesis Testing  ....insert an example to decide if it's a type I or type II error....  "
},
{
  "id": "sec-week6-additional-examples",
  "level": "1",
  "url": "sec-week6-additional-examples.html",
  "type": "Section",
  "number": "",
  "title": "Additional Examples",
  "body": " Additional Examples   We're going to do hypothesis testing and confidence interval estimation for several population parameters:   a mean    the difference between two means    a proportion    the difference between two proportions     ....stuff about templates....?    Tails of a hypothesis test      Tails of the test  Picture      2-tailed  insert image      left-tailed  insert image      right-tailed  insert image      Inference about a Population Mean  We want to say something about a population mean using some sample data.    is the point estimate     is the standard error estimate, and    the distribution with degrees of freedom is the relevant sampling distribution.      Testing a new drug  The times to recover for 50 randomly selected patients using drug B are listed in column B of the file Drug Comparison.xlsx.   Objective: To test whether patients recover, on average, more quickly when using drug B than when using the existing drug A.  ....insert Excel file....     Inference about the Difference of Two Means  .....put stuff about this.....   Productivity and Exercise  Informatrix Software Company installed exercise equipment on site a year ago and wants to know if it has had an effect on productivity.  The company gathered data on a sample of 80 randomly chosen employees: 23 used the exercise facility regularly, 6 exercised regularly elsewhere, and 51 admitted to being nonexercisers.  Test to see if the mean productivity rating for the exerciser population ( ) is greater than the mean productivity rating for the nonexerciser population ( ).    Sales Presentation Reactions  ....change this to not have husbands and wives....  A sample of 10 husbands' and wives' sales presentation ratings are included in the file Sales Presentation Ratings.xlsx.  Objective: To use a paired-sample procedure to test whether there is any difference between husbands' and wives' mean presentation ratings.     Inference for Proportions  How often have you heard on the evening news a survey finding such as:   of the public agree with the president's handling of the economy, with a sampling error of plus or minus   Surveys are often used to estimate proportions, such as the proportion of   the public that agrees (or disagrees) with a certain statement    parts that are within specification limits    customer accounts that are at least two months overdue, and many others     The following example illustrates a z-test for a population proportion .   We don't want to confuse the unknown proportion with the -value of the test. They are logically difference concepts, and just happen to both share the letter .    Customer Complaints  The manager of a customer service department estimates that of written complaints have not obtained a satisfactory response within 30 days of the time the letters were first received.  To meet the goal of halving this value to or less, the manager introduces a new process where the complaining customers receive a prompt and courteous form letter that responds to their problem.  With this new process in place, the manager observes a sample proportion of unsatisfied customers of    Objective: To use a test for a proportion to see if the new process of responding to complaint letters results in an acceptably low proportion of unsatisfied customers.  We want to test the hypotheses below, where is the proportion of all complaints that are still unsatisfied after 30 days.      Inference about the Difference in Proportions Between two Populations  ....say stuff about this.....   Employee Empowerment  ArmCo management at the Midwest plant decided to initiate a number of policies to respond to suggestions from employees who felt ignored by upper management.  To check the policies' effectiveness, they randomly selected 100 employees from their Midwest plant and 300 employees from other plants and asked them to fill out a questionnaire six months after implementing the new policies at the Midwest plant.  The Yes\/No survey contained two questions:   Management at Midwest plant is responsive to employee suggestions for improvements.    Management at Midwest plant is more responsive to suggestions than it used to be.      Objective: To use a test for the difference between proportions to see whether employees appreciate the new suggestions program.    "
},
{
  "id": "subsec-inference-mean-3",
  "level": "2",
  "url": "sec-week6-additional-examples.html#subsec-inference-mean-3",
  "type": "Example",
  "number": "61",
  "title": "Testing a new drug.",
  "body": " Testing a new drug  The times to recover for 50 randomly selected patients using drug B are listed in column B of the file Drug Comparison.xlsx.   Objective: To test whether patients recover, on average, more quickly when using drug B than when using the existing drug A.  ....insert Excel file....  "
},
{
  "id": "subsec-inference-two-means-3",
  "level": "2",
  "url": "sec-week6-additional-examples.html#subsec-inference-two-means-3",
  "type": "Example",
  "number": "62",
  "title": "Productivity and Exercise.",
  "body": " Productivity and Exercise  Informatrix Software Company installed exercise equipment on site a year ago and wants to know if it has had an effect on productivity.  The company gathered data on a sample of 80 randomly chosen employees: 23 used the exercise facility regularly, 6 exercised regularly elsewhere, and 51 admitted to being nonexercisers.  Test to see if the mean productivity rating for the exerciser population ( ) is greater than the mean productivity rating for the nonexerciser population ( ).  "
},
{
  "id": "subsec-inference-two-means-4",
  "level": "2",
  "url": "sec-week6-additional-examples.html#subsec-inference-two-means-4",
  "type": "Example",
  "number": "63",
  "title": "Sales Presentation Reactions.",
  "body": " Sales Presentation Reactions  ....change this to not have husbands and wives....  A sample of 10 husbands' and wives' sales presentation ratings are included in the file Sales Presentation Ratings.xlsx.  Objective: To use a paired-sample procedure to test whether there is any difference between husbands' and wives' mean presentation ratings.  "
},
{
  "id": "subsec-inference-proportions-6",
  "level": "2",
  "url": "sec-week6-additional-examples.html#subsec-inference-proportions-6",
  "type": "Note",
  "number": "64",
  "title": "",
  "body": " We don't want to confuse the unknown proportion with the -value of the test. They are logically difference concepts, and just happen to both share the letter .  "
},
{
  "id": "subsec-inference-proportions-7",
  "level": "2",
  "url": "sec-week6-additional-examples.html#subsec-inference-proportions-7",
  "type": "Example",
  "number": "65",
  "title": "Customer Complaints.",
  "body": " Customer Complaints  The manager of a customer service department estimates that of written complaints have not obtained a satisfactory response within 30 days of the time the letters were first received.  To meet the goal of halving this value to or less, the manager introduces a new process where the complaining customers receive a prompt and courteous form letter that responds to their problem.  With this new process in place, the manager observes a sample proportion of unsatisfied customers of    Objective: To use a test for a proportion to see if the new process of responding to complaint letters results in an acceptably low proportion of unsatisfied customers.  We want to test the hypotheses below, where is the proportion of all complaints that are still unsatisfied after 30 days.   "
},
{
  "id": "subsec-inference-difference-proportions-3",
  "level": "2",
  "url": "sec-week6-additional-examples.html#subsec-inference-difference-proportions-3",
  "type": "Example",
  "number": "66",
  "title": "Employee Empowerment.",
  "body": " Employee Empowerment  ArmCo management at the Midwest plant decided to initiate a number of policies to respond to suggestions from employees who felt ignored by upper management.  To check the policies' effectiveness, they randomly selected 100 employees from their Midwest plant and 300 employees from other plants and asked them to fill out a questionnaire six months after implementing the new policies at the Midwest plant.  The Yes\/No survey contained two questions:   Management at Midwest plant is responsive to employee suggestions for improvements.    Management at Midwest plant is more responsive to suggestions than it used to be.      Objective: To use a test for the difference between proportions to see whether employees appreciate the new suggestions program.  "
},
{
  "id": "sec-chapter9",
  "level": "1",
  "url": "sec-chapter9.html",
  "type": "Section",
  "number": "",
  "title": "Chapter 9:  Regression Analysis",
  "body": " Chapter 9: Regression Analysis   Introduction to Regression  say stuff about what regression is and what the variables are.....  There are business applications of regression analysis in so many different areas! Some examples include:   Economics and market analysis: How is demand impacted by price?    Marketing: How does advertising time on TV and radio influence sales?    Operations: Forecasting demand patterns to make production\/inventory decisions    Finance: Forcasting cash flows, interest rates, economic climate, etc.    Accounting: Estimating production costs     Include some examples with pictures.....    We're going to deal with\/analyze two types of data:    Cross-sectional data are usually data gathered from approximately the same period of time from a population     Time series data involve one or more variables that are observed at several, usually equally-spaced, points in time.   Time series variables are usually related to their own past values a property called autocorrelation  which adds complications to the analysis.                When we're modeling relationships in trends in data, we want to create charts to better understand datasets.   For cross-sectional data, use a scatter chart to compare two quantitative variables.    For time series data, use a line chart to see how a value changes over time.       Scatterplots: Graphing Relationships  Drawing scatterplots is a good way to begin regression analysis.  A scatterplot is a graphical plot of two variables, an and a . If there is any relationship between the two variables, it is usually apparent from the scatterplot.  .....insert geogebra link with moving points and correlation coefficients.....   Sales versus Promotions at Pharmex  Pharmex has collected data from 50 randomly selected metropolitan regions to see how effective its advertising and other promotional activities are.  [insert Excel file]  There are two variables: Pharmex’s promotional expenditures as a percentage of those of the leading competitor (“Promote”) and Pharmex’s sales as a percentage of those of the leading competitor (“Sales”).  Use a scatterplot to examine the relationship between promotional expenditures and sales at Pharmex.    Explaining Overhead Costs at Bendrix  A company manufactures various types of parts for automobiles. The manager of the company wants to get a better understanding of overhead costs.  The data file below contains observations of overhead costs, machine hours, and the number of production runs at the company.  [insert Excel file]  We want to use scatterplots to examine the relationships among overhead, machine hours, and production runs at Bendrix.  (Each observation\/row corresponds to a single month.)   Scatterplots are useful for detecting behavior that might not be obvious otherwise. These behaviors can include:   Linear versus non-linear relationships    Outliers an observation that valls outside the general pattern of the rest of the data    Unequal variance occurs when variance of the dependent variable ( ) depends on the value of the independent variable (scatterplot has a fan shape)    No relationship       Scatterplots: Linear vs. Nonlinear Relationships     A linear relationship means that the points tend to cluster around a straight line. [insert picture\/example]    The scatterplot below illustrates a non-linear relationship. A straight line is not appropriate for this data. (However, data can be linearized through transformation.)       Scatterplots: Outliers  Scatterplots are especially useful for identifying outliers  observations that fall outside of the general pattern of the rest of the observations. [include example!!!]   If an outlier is clearly not a member of the population of interest, it is probably best to delete it from the analysis.    If it isn't clear, run the regression analysis with them and again without them. (If the results are the same in both cases, it is probably best to report them with the outliers included.)       Scatterplots: Unequal Variance  Occasionally, the variance of the dependent variable depends on the value of the explanatory variable.  The image below illustrates an example of unequal variance.   There is a clear upward relationship, but the amount spent varies as salary increases, creating a fan shape.    Unequal variance violates one of the assumptions of linear regression analysis, but there are ways to deal with it.   [insert example image!!!]    Scatterplots: No Relationship  A scatterplot can provide one other useful piece of information: It can indicate that there is no relationship between a pair of variables. (At least no relationship worth pursuing.)   This is usually the case when the scatterplot appears as a shapeless swarm of points, as illustrated in the scatterplot below.    If two variables in the plot are the only variables in the dataset, there is no need for further analysis.   [insert example image!!!!]    Linear Regression  Scatterplots and correlations indicate linear relationships and the strengths of these relationships, but they do not quantify them.  Simple linear regression quantifies the relationship where there is a single explanatory variable ( ).  A simple regression model will be of the form   stuff about least squares and multiple regression, etc.   Sales vs. Promotions (continued)  Find the least squares line for sales as a function of promotional expenses at Pharmex using both of the following approaches:   Superimpose a trend line on a scatterplot and display the equation of the line on the chart.    Use Excel's built-in INTERCEPT and SLOPE functions.     [insert Excel file]    The methods in the example above apply only    Sales vs. Promotions (continued) using LINEST function  We can also use Excel's LINEST function to find the regression model. (It is a strange function, and we generally don't recommend it, but it is available for simple or multiple regression.)  [insert Excel file]   ....put stuff in about standard error of estimate and R-squared    Multiple Regression  ...put stuff in about this....   Multiple Regression of Overhead Data  Use the dataset below to estimate and interpret the equation for Overhead when both explanatory variables, Machine Hours and Production Runs, are included in the regression equation. (Use the Regression tool in Excel's built-in Analysis ToolPak add-in.)  ...insert data....   The value is again the percentage of variation of the dependent variable explained by the combined set of explanatory variables, but it has a serious drawback when we're doing multiple regression. It can only increase when extra explanatory variables are added to an equation. So when we're doing multiple regression, we instead use something called the adjusted .    The adjusted is an alternative measure that adjusts for the number of explanatory variables in the equation.  It is used primarily to monitor whether extra explanatory variables really belong in the equation.   where k is the number of independent variables in the model.    ...talk about the p-value in multiple regression......    Dummy Variables  .....add all the other stuff at the end of this chapter.....   "
},
{
  "id": "def-cross-sec-time-series",
  "level": "2",
  "url": "sec-chapter9.html#def-cross-sec-time-series",
  "type": "Definition",
  "number": "67",
  "title": "",
  "body": "  We're going to deal with\/analyze two types of data:    Cross-sectional data are usually data gathered from approximately the same period of time from a population     Time series data involve one or more variables that are observed at several, usually equally-spaced, points in time.   Time series variables are usually related to their own past values a property called autocorrelation  which adds complications to the analysis.         "
},
{
  "id": "def-single-multiple-regression",
  "level": "2",
  "url": "sec-chapter9.html#def-single-multiple-regression",
  "type": "Definition",
  "number": "68",
  "title": "",
  "body": "     "
},
{
  "id": "subsec-scatterplots-graphing-relationships-5",
  "level": "2",
  "url": "sec-chapter9.html#subsec-scatterplots-graphing-relationships-5",
  "type": "Example",
  "number": "69",
  "title": "Sales versus Promotions at Pharmex.",
  "body": " Sales versus Promotions at Pharmex  Pharmex has collected data from 50 randomly selected metropolitan regions to see how effective its advertising and other promotional activities are.  [insert Excel file]  There are two variables: Pharmex’s promotional expenditures as a percentage of those of the leading competitor (“Promote”) and Pharmex’s sales as a percentage of those of the leading competitor (“Sales”).  Use a scatterplot to examine the relationship between promotional expenditures and sales at Pharmex.  "
},
{
  "id": "subsec-scatterplots-graphing-relationships-6",
  "level": "2",
  "url": "sec-chapter9.html#subsec-scatterplots-graphing-relationships-6",
  "type": "Example",
  "number": "70",
  "title": "Explaining Overhead Costs at Bendrix.",
  "body": " Explaining Overhead Costs at Bendrix  A company manufactures various types of parts for automobiles. The manager of the company wants to get a better understanding of overhead costs.  The data file below contains observations of overhead costs, machine hours, and the number of production runs at the company.  [insert Excel file]  We want to use scatterplots to examine the relationships among overhead, machine hours, and production runs at Bendrix.  (Each observation\/row corresponds to a single month.)  "
},
{
  "id": "subsec-simple-regression-6",
  "level": "2",
  "url": "sec-chapter9.html#subsec-simple-regression-6",
  "type": "Example",
  "number": "71",
  "title": "Sales vs. Promotions (continued).",
  "body": " Sales vs. Promotions (continued)  Find the least squares line for sales as a function of promotional expenses at Pharmex using both of the following approaches:   Superimpose a trend line on a scatterplot and display the equation of the line on the chart.    Use Excel's built-in INTERCEPT and SLOPE functions.     [insert Excel file]  "
},
{
  "id": "subsec-simple-regression-7",
  "level": "2",
  "url": "sec-chapter9.html#subsec-simple-regression-7",
  "type": "Note",
  "number": "72",
  "title": "",
  "body": " The methods in the example above apply only  "
},
{
  "id": "subsec-simple-regression-8",
  "level": "2",
  "url": "sec-chapter9.html#subsec-simple-regression-8",
  "type": "Example",
  "number": "73",
  "title": "Sales vs. Promotions (continued) using LINEST function.",
  "body": " Sales vs. Promotions (continued) using LINEST function  We can also use Excel's LINEST function to find the regression model. (It is a strange function, and we generally don't recommend it, but it is available for simple or multiple regression.)  [insert Excel file]  "
},
{
  "id": "subsec-multiple-regression-3",
  "level": "2",
  "url": "sec-chapter9.html#subsec-multiple-regression-3",
  "type": "Example",
  "number": "74",
  "title": "Multiple Regression of Overhead Data.",
  "body": " Multiple Regression of Overhead Data  Use the dataset below to estimate and interpret the equation for Overhead when both explanatory variables, Machine Hours and Production Runs, are included in the regression equation. (Use the Regression tool in Excel's built-in Analysis ToolPak add-in.)  ...insert data....  "
},
{
  "id": "def-adjusted-r2",
  "level": "2",
  "url": "sec-chapter9.html#def-adjusted-r2",
  "type": "Definition",
  "number": "75",
  "title": "",
  "body": "  The adjusted is an alternative measure that adjusts for the number of explanatory variables in the equation.  It is used primarily to monitor whether extra explanatory variables really belong in the equation.   where k is the number of independent variables in the model.   "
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
