export interface RegionData {
  name: string
  minimumLivingCost: number
  costs: {
    noDependent: number
    quarter: number
    third: number
    half: number
    one: number
    two: number
    three: number
    four: number
  }
}

export const REGIONS: RegionData[] = [
  {
    name: "臺北市",
    minimumLivingCost: 20379,
    costs: {
      noDependent: 24455,
      quarter: 30569,
      third: 32606,
      half: 36682,
      one: 48910,
      two: 73364,
      three: 97819,
      four: 122274,
    },
  },
  {
    name: "新北市",
    minimumLivingCost: 16900,
    costs: {
      noDependent: 20280,
      quarter: 25350,
      third: 27040,
      half: 30420,
      one: 40560,
      two: 60840,
      three: 81120,
      four: 101400,
    },
  },
  {
    name: "桃園市",
    minimumLivingCost: 16768,
    costs: {
      noDependent: 20122,
      quarter: 25152,
      third: 26829,
      half: 30182,
      one: 40243,
      two: 60365,
      three: 80486,
      four: 100608,
    },
  },
  {
    name: "臺中市",
    minimumLivingCost: 16077,
    costs: {
      noDependent: 19292,
      quarter: 24116,
      third: 25723,
      half: 28939,
      one: 38585,
      two: 57877,
      three: 77170,
      four: 96462,
    },
  },
  {
    name: "臺南市",
    minimumLivingCost: 15515,
    costs: {
      noDependent: 18618,
      quarter: 23273,
      third: 24824,
      half: 27927,
      one: 37236,
      two: 55854,
      three: 74472,
      four: 93090,
    },
  },
  {
    name: "高雄市",
    minimumLivingCost: 16040,
    costs: {
      noDependent: 19248,
      quarter: 24060,
      third: 25664,
      half: 28872,
      one: 38496,
      two: 57744,
      three: 76992,
      four: 96240,
    },
  },
  // Taiwan Province counties and cities
  {
    name: "基隆市",
    minimumLivingCost: 15515,
    costs: {
      noDependent: 18618,
      quarter: 23273,
      third: 24824,
      half: 27927,
      one: 37236,
      two: 55854,
      three: 74472,
      four: 93090,
    },
  },
  {
    name: "新竹市",
    minimumLivingCost: 15515,
    costs: {
      noDependent: 18618,
      quarter: 23273,
      third: 24824,
      half: 27927,
      one: 37236,
      two: 55854,
      three: 74472,
      four: 93090,
    },
  },
  {
    name: "嘉義市",
    minimumLivingCost: 15515,
    costs: {
      noDependent: 18618,
      quarter: 23273,
      third: 24824,
      half: 27927,
      one: 37236,
      two: 55854,
      three: 74472,
      four: 93090,
    },
  },
  {
    name: "新竹縣",
    minimumLivingCost: 15515,
    costs: {
      noDependent: 18618,
      quarter: 23273,
      third: 24824,
      half: 27927,
      one: 37236,
      two: 55854,
      three: 74472,
      four: 93090,
    },
  },
  {
    name: "苗栗縣",
    minimumLivingCost: 15515,
    costs: {
      noDependent: 18618,
      quarter: 23273,
      third: 24824,
      half: 27927,
      one: 37236,
      two: 55854,
      three: 74472,
      four: 93090,
    },
  },
  {
    name: "彰化縣",
    minimumLivingCost: 15515,
    costs: {
      noDependent: 18618,
      quarter: 23273,
      third: 24824,
      half: 27927,
      one: 37236,
      two: 55854,
      three: 74472,
      four: 93090,
    },
  },
  {
    name: "南投縣",
    minimumLivingCost: 15515,
    costs: {
      noDependent: 18618,
      quarter: 23273,
      third: 24824,
      half: 27927,
      one: 37236,
      two: 55854,
      three: 74472,
      four: 93090,
    },
  },
  {
    name: "雲林縣",
    minimumLivingCost: 15515,
    costs: {
      noDependent: 18618,
      quarter: 23273,
      third: 24824,
      half: 27927,
      one: 37236,
      two: 55854,
      three: 74472,
      four: 93090,
    },
  },
  {
    name: "嘉義縣",
    minimumLivingCost: 15515,
    costs: {
      noDependent: 18618,
      quarter: 23273,
      third: 24824,
      half: 27927,
      one: 37236,
      two: 55854,
      three: 74472,
      four: 93090,
    },
  },
  {
    name: "屏東縣",
    minimumLivingCost: 15515,
    costs: {
      noDependent: 18618,
      quarter: 23273,
      third: 24824,
      half: 27927,
      one: 37236,
      two: 55854,
      three: 74472,
      four: 93090,
    },
  },
  {
    name: "宜蘭縣",
    minimumLivingCost: 15515,
    costs: {
      noDependent: 18618,
      quarter: 23273,
      third: 24824,
      half: 27927,
      one: 37236,
      two: 55854,
      three: 74472,
      four: 93090,
    },
  },
  {
    name: "花蓮縣",
    minimumLivingCost: 15515,
    costs: {
      noDependent: 18618,
      quarter: 23273,
      third: 24824,
      half: 27927,
      one: 37236,
      two: 55854,
      three: 74472,
      four: 93090,
    },
  },
  {
    name: "臺東縣",
    minimumLivingCost: 15515,
    costs: {
      noDependent: 18618,
      quarter: 23273,
      third: 24824,
      half: 27927,
      one: 37236,
      two: 55854,
      three: 74472,
      four: 93090,
    },
  },
  {
    name: "澎湖縣",
    minimumLivingCost: 15515,
    costs: {
      noDependent: 18618,
      quarter: 23273,
      third: 24824,
      half: 27927,
      one: 37236,
      two: 55854,
      three: 74472,
      four: 93090,
    },
  },
  {
    name: "金門縣",
    minimumLivingCost: 14341,
    costs: {
      noDependent: 17209,
      quarter: 21512,
      third: 22946,
      half: 25814,
      one: 34418,
      two: 51628,
      three: 68837,
      four: 86046,
    },
  },
  {
    name: "連江縣",
    minimumLivingCost: 14341,
    costs: {
      noDependent: 17209,
      quarter: 21512,
      third: 22946,
      half: 25814,
      one: 34418,
      two: 51628,
      three: 68837,
      four: 86046,
    },
  },
]

export interface DependencyDetail {
  type: "children" | "parents"
  count: number
  ratio: number
  totalCost: number
}

export interface CalculationResult {
  basicAmount: number
  personalLivingCost: number
  dependentLivingCost: number
  dependencyDetails: DependencyDetail[]
  totalLivingCost: number
  candidateGarnishment: number
  legalLimit: number
  actualGarnishment: number
  canBeGarnished: boolean
}

export function calculateGarnishment(
  monthlySalary: number,
  regionIndex: number,
  childrenCount: number,
  parentsCount: number,
  isMarried: boolean,
): CalculationResult {
  const region = REGIONS[regionIndex]
  const basicAmount = region.minimumLivingCost * 1.2
  const personalLivingCost = basicAmount

  // Calculate dependent living cost with detailed breakdown
  const dependencyDetails: DependencyDetail[] = []
  let dependentLivingCost = 0

  // Children dependency
  if (childrenCount > 0) {
    let childrenRatio = 1.0
    if (isMarried) {
      // If married, child support may be shared with spouse
      childrenRatio = 0.5
    }
    const childrenCost = childrenCount * basicAmount * childrenRatio
    dependencyDetails.push({
      type: "children",
      count: childrenCount,
      ratio: childrenRatio,
      totalCost: childrenCost,
    })
    dependentLivingCost += childrenCost
  }

  // Parents dependency
  if (parentsCount > 0) {
    const parentRatio = 1.0
    const parentsCost = parentsCount * basicAmount * parentRatio
    dependencyDetails.push({
      type: "parents",
      count: parentsCount,
      ratio: parentRatio,
      totalCost: parentsCost,
    })
    dependentLivingCost += parentsCost
  }

  const totalLivingCost = personalLivingCost + dependentLivingCost
  const candidateGarnishment = Math.max(0, monthlySalary - totalLivingCost)
  const legalLimit = monthlySalary * (1 / 3)
  const actualGarnishment = Math.min(candidateGarnishment, legalLimit)
  const canBeGarnished = actualGarnishment > 0

  return {
    basicAmount,
    personalLivingCost,
    dependentLivingCost,
    dependencyDetails,
    totalLivingCost,
    candidateGarnishment,
    legalLimit,
    actualGarnishment,
    canBeGarnished,
  }
}
