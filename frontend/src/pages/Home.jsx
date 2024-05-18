import React, { useEffect } from 'react';

const Home = () => {
    useEffect(() => {
    }, []);

    return (
        <div className="container mt-5">
            <div className="card mb-3">
                <div className="card-body">
                    <h1 className="card-title text-center">About Porsche</h1>
                </div>
            </div>

            <div className="row">
                <div className="col-6">
                    <div className="card mb-3" style={{ width: "800px" }}>
                        <div className="card-body">
                            <h2 className="card-title">History</h2>
                            <p className="card-text">
                                Porsche, a German automobile manufacturer specializing in high-performance sports cars,
                                SUVs, and sedans, was founded in 1931 by Ferdinand Porsche. The company's headquarters
                                are located in Stuttgart, Germany.
                            </p>
                            <p className="card-text">
                                Since its inception, Porsche has built a reputation for engineering excellence and
                                innovative design. One of its most iconic creations is the Porsche 911, which first
                                debuted in 1963 and remains a symbol of the brand's heritage.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="col-6">
                    <div className="card mb-3" style={{ width: "400px" }}>
                        <div className="card-body">
                            <h2 className="card-title">Mission</h2>
                            <p className="card-text">
                                Porsche's mission is to create exceptional sports cars that offer an unparalleled driving
                                experience. The company is committed to pushing the boundaries of performance, design,
                                and technology while maintaining a dedication to quality and craftsmanship.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="col-6">
                    <div className="card mb-3" style={{ width: "400px" }}>
                        <div className="card-body">
                            <h2 className="card-title">Notable Achievements</h2>
                            <ul className="list-group list-group-flush">
                                <li className="list-group-item">
                                    Winning the 24 Hours of Le Mans, one of the world's most prestigious endurance races,
                                    multiple times.
                                </li>
                                <li className="list-group-item">
                                    Introducing the Porsche 356 in 1948, the company's first production automobile and
                                    the beginning of its legacy in the automotive industry.
                                </li>
                                <li className="list-group-item">
                                    Continuously refining and improving the Porsche 911, which has become one of the most
                                    iconic and enduring sports cars of all time.
                                </li>
                                <li className="list-group-item">
                                    Expanding its lineup to include SUVs like the Porsche Cayenne and electric vehicles
                                    like the Porsche Taycan, demonstrating a commitment to innovation and sustainability.
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
