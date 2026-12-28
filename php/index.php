<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PHP Learning 101</title>
    <link rel="shortcut icon" href="./images/php-logo.png" type="image/x-icon">
</head>
<body>

    <h1>This is PHP + OOP Learning Room.</h1>

    <h1><?php echo "How are you? <br>" ?></h1>

    <h1><?php echo "<span>Hey</span> <br>" ?></h1>

    <h1>
        <i>
        <?php 
        echo "Hey <br>" 
        ?>
        </i>
    </h1>

    <?php 
        // Data Type

        // String
        // $name1 = 'Hi There';
        // $name2 = "Hello There";
        // echo $name1;
        // echo $name2;

        // Number
        // $num1 = 12; // Integer
        // $num2 = 15.3; // Float
        // $num3 = $num1 + $num2;
        // echo $num3;

        // Boolean
        // $isNotMarried = true;
        // $isMarried = false;
        // echo $isMarried;
        // echo $isNotMarried;

        // echo > true - 1, false - 0 or nothing

        // Undefined > error
        // $testing;
        // echo $testing;

        // Null
        // $test = null;
        // echo $test;

        // Operator

        // Arematic Operator (+, -, *, /, %)

        // $num1 = 10 + 10;
        // $num2 = 10 - 5;
        // $num3 = 10 * 5;
        // $num4 = 10 / 2;
        // $num5 = 10 % 3;

        // echo $num1;
        // echo $num2;
        // echo $num3;
        // echo $num4;
        // echo $num5;

        // Comparison Operator (<, >, <=, >=, ==, ===, !=)

        // echo 5 > 3;
        // echo 5 < 3;

    // var_dump(5 > 3);
    // var_dump(5 < 3);
    // var_dump(5 >= 5);
    // var_dump(5 <= 2);
    // var_dump(5 == "5");
    // var_dump(5 === "5");
    // var_dump(5 != 4);
    // var_dump(5 != 5);

        // Logical Operator (AND OR NOT)
        // AND && (All true > true, One false > false)

        // $name = "Min";
        // $age = 24;

        // var_dump($name === "Min" && $age >= 18);
        // var_dump($name === "min" && $age >= 18);

        // OR || (One true > true, All flase > false)

        // $name = "Min";
        // $age = 24;

        // var_dump($name === "min" || $age >= 18);
        // var_dump($name === "min" || $age < 18);

        // NOT ! (true > false, false > ture)

        // $isMarried = true;
        // $isMarried = false;
        // var_dump(!$isMarried);

        // Array

        // Numeric Array
        // $name = ['Aung Aung', 'Mg Mg', 'Kyaw Kyaw'];

        // $name[3] = 'Min Min'; // Write

        // echo $name [10];
        // echo $name [2]; // Read
        // echo $name [3]; // Read

        // Asociative Array
        // $person = [
        //     "name" => "Liam",
        //     "age" => 24,
        //     "isMarried" => true
        // ];

        // $person["professional"] = "Software Development";

        //echo $person;
        // var_dump($person);
        // echo $person["age"];
        // echo $person["isMarried"];


        // Object


        // Function

        // function callName($name) {
        //     // echo "Hello" + $name;
        //     echo "Hello" . $name . "<br>";
        //     return "Hey, I am Liam.";
        // }
        // callName("Min Min");
        // callName("Yair Yair");
        // callName("Htet Htet");
        // $value = callName("Mg Mg");
        // echo $value;

        // Conditional Statement (if else, else if)

        // if() {
            
        // }else if() {

        // }else {

        // };

        // Looping (for loop, foreach loop)

        // $names = ['Aung Aung', 'Mg Mg', 'Kyaw Kyaw'];

        // for($i = 0; $i < 3; $i++){
        //     echo $names[$i] . "<br><br>";
        // }

        $names = ['Aung Aung', 'Mg Mg', 'Kyaw Kyaw'];

        foreach($names as $name){
            echo $name . "<br><br>";
        }
    ?>
    
</body>
</html>

<?php 
echo "Hello World Again. This is PHP Learning.<br>" 
?>