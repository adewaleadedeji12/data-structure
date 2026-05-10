// Procedure to calculate dot product
PROCEDURE dot_product(v1, v2: ARRAY_OF REAL; VAR ps: REAL)
VAR
    i : INTEGER;
BEGIN
    ps := 0;
    // Assuming vectors are of the same length
    FOR i FROM 0 TO length(v1) - 1 DO
        ps := ps + (v1[i] * v2[i]);
    END_FOR
END

// Algorithm using the Procedure
ALGORITHM Check_Orthogonal_Procedure
VAR
    v1, v2 : ARRAY_OF REAL;
    ps : REAL;
    i, n : INTEGER;
BEGIN
    Write("Enter the number of vector pairs (n): ");
    Read(n);

    FOR i FROM 1 TO n DO
        // Assume read_vector populates the array
        Read(v1); 
        Read(v2);

        // Call procedure. ps is passed by reference.
        dot_product(v1, v2, ps);

        IF (ps = 0) THEN
            Write("Pair ", i, " are orthogonal.");
        ELSE
            Write("Pair ", i, " are NOT orthogonal.");
        END_IF
    END_FOR
END



// solution 2
// Function to calculate and return dot product
FUNCTION dot_product_func(v1, v2: ARRAY_OF REAL) : REAL
VAR
    i : INTEGER;
    ps : REAL;
BEGIN
    ps := 0;
    FOR i FROM 0 TO length(v1) - 1 DO
        ps := ps + (v1[i] * v2[i]);
    END_FOR
    RETURN ps;
END

// Algorithm using the Function
ALGORITHM Check_Orthogonal_Function
VAR
    v1, v2 : ARRAY_OF REAL;
    result : REAL;
    i, n : INTEGER;
BEGIN
    Write("Enter the number of vector pairs (n): ");
    Read(n);

    FOR i FROM 1 TO n DO
        Read(v1);
        Read(v2);

        // Assign the returned value to result
        result := dot_product_func(v1, v2);

        IF (result = 0) THEN
            Write("Pair ", i, " are orthogonal.");
        ELSE
            Write("Pair ", i, " are NOT orthogonal.");
        END_IF
    END_FOR
END
