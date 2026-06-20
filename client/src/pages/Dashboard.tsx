import { useEffect, useState } from "react";
import Navbar from "../components/common/Navbar";
import Loader from "../components/common/Loader";
import Button from "../components/common/Button";
import CaloriesCard from "../components/dashboard/CaloriesCard";
import WaterIntake from "../components/dashboard/WaterIntake";
import SleepCard from "../components/dashboard/SleepCard";
import FoodsToEat from "../components/dashboard/FoodsToEat";
import FoodsToAvoid from "../components/dashboard/FoodsToAvoid";
import WorkoutCard from "../components/dashboard/WorkoutCard";
import {
  generatePlan,
  getRecommendation,
} from "../services/recommendationService";
import { Recommendation } from "../types/recommendationTypes";
import { getErrorMessage } from "../utils/getErrorMessage";

const Dashboard = () => {
  const [recommendation, setRecommendation] = useState<Recommendation | null>(
    null,
  );
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const fetchRecommendation = async () => {
      try {
        const response = await getRecommendation();
        setRecommendation(response.data);
      } catch {
        setRecommendation(null);
      } finally {
        setFetching(false);
      }
    };
    fetchRecommendation();
  }, []);
  const handleGeneratePlan = async () => {
    try {
      setLoading(true);
      const response = await generatePlan();
      setRecommendation(response.data);
    } catch (error) {
      alert(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };
  if (fetching) {
    return <Loader />;
  }

  return (
    <>
      <Navbar />
      <div className="mx-auto max-w-7xl p-4 sm:p-6">
        <div
          className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center 
          sm:justify-between"
        >
          <Button
            className="text-xl cursor-pointer"
            loading={loading}
            onClick={handleGeneratePlan}
          >
            Generate Fitness Plan
          </Button>
        </div>

        {!recommendation ? (
          <div className="p-8 mt-16 text-center">
            <p className="text-gray-600 text-lg">
              No Fitness Plan Generated Yet !
            </p>
          </div>
        ) : (
          <>
            <div className="grid gap-5 md:grid-cols-3">
              <CaloriesCard calories={recommendation.dailyCalories} />
              <WaterIntake waterIntake={recommendation.waterIntake} />
              <SleepCard sleepHours={recommendation.sleepHours} />
            </div>
            <div className="mt-6 grid gap-5 lg:grid-cols-2">
              <FoodsToEat foods={recommendation.foodsToEat} />
              <FoodsToAvoid foods={recommendation.foodsToAvoid} />
            </div>
            <div className="mt-6">
              <WorkoutCard workouts={recommendation.workouts} />
            </div>
          </>
        )}
      </div>
    </>
  );
};
export default Dashboard;
