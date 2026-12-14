window.G_QUESTIONS.push(...[
  {
    id: "d05-01",
    domain: "d05",
    termId: "t05-01",
    level: 1,
    topic: "畳み込み層",
    q: "画像などの局所領域に同じ重み（フィルタ）をスライド適用し、位置ずれに強く少ないパラメータで特徴を抽出する層を（　）という。",
    choices: [
      "全結合層",
      "プーリング層",
      "畳み込み層",
      "回帰結合層"
    ],
    answer: 2,
    keyTerm: "畳み込み層",
    explain: "畳み込み層は小さな虫眼鏡（フィルタ）を画像全体に滑らせるように動かして特徴を見つける層です。同じフィルタを使い回すため、重みの数を少なく抑えながら物の位置が少しずれても見つけられます。"
  },
  {
    id: "d05-02",
    domain: "d05",
    termId: "t05-01",
    level: 1,
    topic: "畳み込み層",
    q: "全結合層と比べ、畳み込み層が空間構造を保ったまま効率よく学習できる理由となる2つの仕組みの組み合わせはどれか。",
    choices: [
      "局所結合と重み共有",
      "時間展開と誤差逆伝播",
      "平均化とチャネル圧縮",
      "正規化とバイパス加算"
    ],
    answer: 0,
    keyTerm: "畳み込み層",
    explain: "畳み込み層は近くの画素だけを見る「局所結合」と、場所が変わっても同じフィルタを使う「重み共有」がポイントです。この2つのおかげで画像の並び順を壊さず、少ないパラメータで学習できます。"
  },
  {
    id: "d05-03",
    domain: "d05",
    termId: "t05-02",
    level: 1,
    topic: "受容野",
    q: "ある特徴マップ上の1画素の値を決めるために参照されている、元の入力画像上の領域の広さを（　）という。",
    choices: [
      "特徴マップ",
      "受容野",
      "ストライド",
      "潜在空間"
    ],
    answer: 1,
    keyTerm: "受容野",
    explain: "受容野とは、出力側の1つの点が「元の画像のどれだけ広い範囲を見ているか」を表す広さのことです。層を深く重ねるほど、1点が参照する入力側の範囲（視野）は広くなります。"
  },
  {
    id: "d05-04",
    domain: "d05",
    termId: "t05-03",
    level: 1,
    topic: "ゼロパディング",
    q: "畳み込みの前に特徴マップの外周を0で埋めることで、端の画素情報がすぐ消えるのを防ぎ出力サイズを保つ手法を（　）という。",
    choices: [
      "スキップ結合",
      "データ拡張",
      "プーリング層",
      "ゼロパディング"
    ],
    answer: 3,
    keyTerm: "ゼロパディング",
    explain: "ゼロパディングは、画像のまわりに「0の額縁」を足してから畳み込みを行う工夫です。額縁があることで画像の端の画素もしっかり参照され、出力サイズが小さくなりすぎるのを防げます。"
  },
  {
    id: "d05-05",
    domain: "d05",
    termId: "t05-04",
    level: 1,
    topic: "1×1畳み込み",
    q: "高さ・幅を変えずに各画素のチャネル方向だけを線形結合＋非線形変換し、チャネル数の圧縮や計算量削減を行う手法を（　）という。",
    choices: [
      "転置畳み込み",
      "膨張畳み込み",
      "1×1畳み込み",
      "ゼロパディング"
    ],
    answer: 2,
    keyTerm: "1×1畳み込み",
    explain: "1×1畳み込みは、画像の縦横サイズはそのままに、重なり合ったチャネル同士だけを混ぜ合わせる処理です。チャネル数をギュッと減らして後続の計算量を軽くしたいときに活躍します。"
  },
  {
    id: "d05-06",
    domain: "d05",
    termId: "t05-05",
    level: 1,
    topic: "Depthwise Separable Convolution",
    q: "空間方向の畳み込みとチャネル方向の畳み込みの2段階に分割し、精度を保ったまま計算量を激減させる手法はどれか。",
    choices: [
      "Transposed Convolution",
      "Depthwise Separable Conv",
      "Pointwise Convolution",
      "Dilated Convolution"
    ],
    answer: 1,
    keyTerm: "Depthwise Separable Convolution",
    explain: "Depthwise Separable Convolutionは、平面方向とチャネル方向の畳み込みを別々に分ける省エネ手法です。通常の3次元フィルタで一括処理するより計算回数を大幅に減らせます。"
  },
  {
    id: "d05-07",
    domain: "d05",
    termId: "t05-06",
    level: 1,
    topic: "Dilated Convolution",
    q: "フィルタの要素間に隙間（dilation rate）を空けて配置し、パラメータ数や解像度を犠牲にせず広い受容野を得る手法を（　）という。",
    choices: [
      "Dilated Convolution",
      "Pointwise Convolution",
      "Transposed Convolution",
      "Spatial Pooling"
    ],
    answer: 0,
    keyTerm: "Dilated Convolution",
    explain: "Dilated Convolution（膨張畳み込み）は、フィルタの針と針の間に隙間を空けて飛び飛びで画素を見る手法です。重みを増やさず、画像サイズも縮めずに広い範囲の文脈を捉えられます。"
  },
  {
    id: "d05-08",
    domain: "d05",
    termId: "t05-07",
    level: 1,
    topic: "転置畳み込み",
    q: "縮小された特徴マップに隙間を作って畳み込むことで、学習可能なパラメータを用いて高解像度へ拡大する層を（　）という。",
    choices: [
      "プーリング層",
      "全結合層",
      "1×1畳み込み",
      "転置畳み込み"
    ],
    answer: 3,
    keyTerm: "転置畳み込み",
    explain: "転置畳み込みは、小さくなった特徴マップを元の大きな画像サイズへ戻す（アップサンプリング）ための層です。広げ方もデータの学習を通じて自動で調整できるのが特徴です。"
  },
  {
    id: "d05-09",
    domain: "d05",
    termId: "t05-08",
    level: 1,
    topic: "プーリング層",
    q: "局所領域の最大値や平均値を取り出して特徴マップを縮小し、計算コストを減らす重みのない層を（　）という。",
    choices: [
      "スキップ結合",
      "プーリング層",
      "ゼロパディング",
      "転置畳み込み"
    ],
    answer: 1,
    keyTerm: "プーリング層",
    explain: "プーリング層は、決められた狭い枠の中から最大値や平均値だけを残してサイズを縮める層です。学習する重みを持たないシンプルな集計処理で、計算コストを軽くできます。"
  },
  {
    id: "d05-10",
    domain: "d05",
    termId: "t05-08",
    level: 1,
    topic: "プーリング層",
    q: "Max Poolingなどのプーリング層を導入することで、計算コスト削減とあわせて得られるメリットとして適切なものはどれか。",
    choices: [
      "チャネル数の自動的な増加",
      "出力画像の空間解像度の拡大",
      "わずかな位置ずれへの頑健性",
      "語順情報の明示的な付与"
    ],
    answer: 2,
    keyTerm: "プーリング層",
    explain: "プーリング層は領域内で一番強い反応や平均を取るため、対象物が1〜2画素ずれても出力が大きく変わりません。この性質により、わずかな位置ずれに強いモデルになります。"
  },
  {
    id: "d05-11",
    domain: "d05",
    termId: "t05-09",
    level: 1,
    topic: "Global Average Pooling",
    q: "各チャネルの特徴マップ全体を1つの平均値に圧縮し、巨大な全結合層を置き換えて過学習とパラメータ数を減らす手法を（　）という。",
    choices: [
      "Global Average Pooling",
      "Transposed Convolution",
      "Multi-Head Attention",
      "Pointwise Convolution"
    ],
    answer: 0,
    keyTerm: "Global Average Pooling",
    explain: "Global Average Pooling（GAP）は、各チャネルの縦×横の面全体を一気に1つの平均値（1×1）へまとめる手法です。パラメータ数が巨大な全結合層の代わりに使うことで過学習を抑えられます。"
  },
  {
    id: "d05-12",
    domain: "d05",
    termId: "t05-10",
    level: 1,
    topic: "Batch Normalization",
    q: "ミニバッチ単位で各チャネルの活性化値を整え、学習の安定化・高速化と初期値への依存低減を実現する手法を（　）という。",
    choices: [
      "Layer Normalization",
      "Positional Encoding",
      "Dilated Convolution",
      "Batch Normalization"
    ],
    answer: 3,
    keyTerm: "Batch Normalization",
    explain: "Batch Normalizationは、まとめて入力したミニバッチ単位でデータのばらつきを揃える手法です。各層に伝わる値の偏りを直すことで、学習を速く安定して進められるようになります。"
  },
  {
    id: "d05-13",
    domain: "d05",
    termId: "t05-10",
    level: 1,
    topic: "Batch Normalization",
    q: "Batch Normalizationでは、ミニバッチ単位で各チャネルの活性化値をどのような統計量に整えるか。",
    choices: [
      "最小値0・最大値1",
      "平均1・分散0",
      "平均0・分散1",
      "中央値0・合計1"
    ],
    answer: 2,
    keyTerm: "Batch Normalization",
    explain: "Batch Normalizationは、ミニバッチ内の複数データから計算した平均と分散を使い、値を「平均0・分散1」に標準化します。極端に大きすぎる値や小さすぎる値を防いで学習を安定させます。"
  },
  {
    id: "d05-14",
    domain: "d05",
    termId: "t05-11",
    level: 1,
    topic: "Layer Normalization",
    q: "1つのデータサンプル内の全特徴量で平均と分散を計算して正規化し、RNNやTransformerの学習を安定させる手法を（　）という。",
    choices: [
      "Batch Normalization",
      "Layer Normalization",
      "Positional Encoding",
      "Global Average Pooling"
    ],
    answer: 1,
    keyTerm: "Layer Normalization",
    explain: "Layer Normalizationは、他のサンプルと比べず「1つのデータの中身だけ」で平均と分散を揃える正規化です。バッチサイズに影響されないため、RNNやTransformerと相性が良いです。"
  },
  {
    id: "d05-15",
    domain: "d05",
    termId: "t05-12",
    level: 1,
    topic: "スキップ結合",
    q: "層の入力を出力へ直接足し合わせるバイパスを設け、深いネットワークでも勾配消失と劣化問題を防ぐ構造を（　）という。",
    choices: [
      "スキップ結合",
      "ゼロパディング",
      "プーリング層",
      "Attention機構"
    ],
    answer: 0,
    keyTerm: "スキップ結合",
    explain: "スキップ結合（残差接続）は、途中の層を飛び越えて入力を出力側へ直接足し合わせる近道ルートです。この近道があるおかげで、層を何十層と深くしても学習信号が消えにくくなります。"
  },
  {
    id: "d05-16",
    domain: "d05",
    termId: "t05-13",
    level: 1,
    topic: "回帰結合層（RNN）",
    q: "前の時刻の隠れ状態を次の時刻の入力として再利用し、文章や音声などの可変長な時系列データを扱うネットワークを（　）という。",
    choices: [
      "畳み込み層（CNN）",
      "オートエンコーダ",
      "回帰結合層（RNN）",
      "全結合層（MLP）"
    ],
    answer: 2,
    keyTerm: "回帰結合層（RNN）",
    explain: "回帰結合層（RNN）は、一つ前の時刻で覚えたメモ（隠れ状態）を次の時刻へバトン渡ししながら順番に処理する構造です。文章や音声など、長さが変わるデータを読むのに向いています。"
  },
  {
    id: "d05-17",
    domain: "d05",
    termId: "t05-14",
    level: 1,
    topic: "BPTT",
    q: "RNNを時間方向に展開した計算グラフに対して誤差逆伝播を適用する学習法を（　）という。",
    choices: [
      "LSTM",
      "Seq2Seq",
      "CEC",
      "BPTT"
    ],
    answer: 3,
    keyTerm: "BPTT",
    explain: "BPTT（通時的誤差逆伝播法）は、RNNのループを時間軸に沿って一直線に展開し、過去へ遡って誤差を伝える学習法です。ただし系列が長すぎると勾配が消えたり爆発したりする弱点があります。"
  },
  {
    id: "d05-18",
    domain: "d05",
    termId: "t05-15",
    level: 1,
    topic: "LSTM",
    q: "記憶セル（CEC）と3つのゲートを備え、通常のRNNでは困難だった長期の依存関係を保持できる構造を（　）という。",
    choices: [
      "GRU",
      "LSTM",
      "BPTT",
      "VAE"
    ],
    answer: 1,
    keyTerm: "LSTM",
    explain: "LSTMは、情報を長く保つ専用のノート（記憶セル）と3つの出し入れ口（ゲート）を持つ構造です。大事な記憶を残し不要な情報を捨てる調整ができるため、長い文章でも前の文脈を覚えられます。"
  },
  {
    id: "d05-19",
    domain: "d05",
    termId: "t05-15",
    level: 1,
    topic: "LSTM",
    q: "LSTMが記憶セル（CEC）への情報の出し入れを制御するために備えている3つのゲートの組み合わせはどれか。",
    choices: [
      "忘却・入力・出力",
      "更新・リセット・出力",
      "圧縮・復元・正規化",
      "参照・結合・射影"
    ],
    answer: 0,
    keyTerm: "LSTM",
    explain: "LSTMの3つのゲートは「忘却ゲート・入力ゲート・出力ゲート」です。何を忘れ、何を新しく覚え、何を次の出力に渡すかをそれぞれ独立した門番としてコントロールします。"
  },
  {
    id: "d05-20",
    domain: "d05",
    termId: "t05-16",
    level: 1,
    topic: "GRU",
    q: "LSTMの記憶セルを廃して更新・リセットの2ゲートに簡略化し、少ないパラメータで長期記憶を扱う構造を（　）という。",
    choices: [
      "BPTT",
      "LSTM",
      "Seq2Seq",
      "GRU"
    ],
    answer: 3,
    keyTerm: "GRU",
    explain: "GRUは、LSTMの複雑な仕組みを「更新ゲート」と「リセットゲート」の2つだけにスリム化した構造です。記憶セルを持たずパラメータが少ないため、LSTMと同等の記憶力をより軽く実現できます。"
  },
  {
    id: "d05-21",
    domain: "d05",
    termId: "t05-17",
    level: 1,
    topic: "Seq2Seq",
    q: "Encoderで入力文を文脈ベクトルに圧縮し、Decoderで別言語などに変換する枠組みを（　）という。",
    choices: [
      "Autoencoder",
      "Seq2Seq",
      "MobileNet",
      "DenseNet"
    ],
    answer: 1,
    keyTerm: "Seq2Seq",
    explain: "Seq2Seq（Encoder-Decoderモデル）は、入力文をいったん要約（文脈ベクトル）にまとめ、それをもとに翻訳先などの文章を組み立てる仕組みです。入力と出力の文字数が違うタスクを解けます。"
  },
  {
    id: "d05-22",
    domain: "d05",
    termId: "t05-18",
    level: 1,
    topic: "Attention機構",
    q: "出力の1語を生成するたびに入力側のどの単語に注目すべきかを動的に重み付けする仕組みを（　）という。",
    choices: [
      "Attention機構",
      "オートエンコーダ",
      "Self-Attention",
      "回帰結合層（RNN）"
    ],
    answer: 0,
    keyTerm: "Attention機構",
    explain: "Attention機構は、翻訳などで1語訳すたびに「元の文のどこを見ればいいか」へ視線を向ける仕組みです。1つの要約だけに頼らず入力の各単語を直接見直せるため、長文でも訳抜けが減ります。"
  },
  {
    id: "d05-23",
    domain: "d05",
    termId: "t05-19",
    level: 1,
    topic: "Self-Attention",
    q: "同じ文章内のすべての単語同士で関連度を測り、離れた単語間の関係も1ステップで捉える機構を（　）という。",
    choices: [
      "Encoder-Decoder",
      "Dilated Conv",
      "Self-Attention",
      "Batch Norm"
    ],
    answer: 2,
    keyTerm: "Self-Attention",
    explain: "Self-Attention（自己注意機構）は、同じ文章の中の単語同士が直接お互いにどれだけ関係しているかを計算する仕組みです。文頭と文末のように遠く離れた単語同士も1回で結びつけられます。"
  },
  {
    id: "d05-24",
    domain: "d05",
    termId: "t05-19",
    level: 1,
    topic: "Self-Attention",
    q: "Self-Attentionにおいて、同じ文章内の単語同士の関連度を測り情報を集約するために用いる3つの要素の組み合わせはどれか。",
    choices: [
      "忘却・入力・出力の各ゲート",
      "平均・分散・移動平均の統計量",
      "空間・チャネル・時間の3軸",
      "Query・Key・Value"
    ],
    answer: 3,
    keyTerm: "Self-Attention",
    explain: "Self-Attentionでは検索の問いに当たる「Query」、見出しに当たる「Key」、中身のデータに当たる「Value」の3つを使います。QueryとKeyの一致度に応じてValueを集めることで文脈を捉えます。"
  },
  {
    id: "d05-25",
    domain: "d05",
    termId: "t05-20",
    level: 1,
    topic: "Multi-Head Attention",
    q: "Q・K・Vを複数のヘッドに分割して並列にAttentionを計算し、多様な視点の関係を同時に捉える構造を（　）という。",
    choices: [
      "Layer Normalization",
      "Multi-Head Attention",
      "Positional Encoding",
      "Global Average Pooling"
    ],
    answer: 1,
    keyTerm: "Multi-Head Attention",
    explain: "Multi-Head Attentionは、複数の注目レンズ（ヘッド）を並べて同時にAttentionを計算する構造です。1つのレンズだけでなく「文法を見る担当」「代名詞の指す先を見る担当」など多角的に捉えられます。"
  },
  {
    id: "d05-26",
    domain: "d05",
    termId: "t05-21",
    level: 1,
    topic: "Positional Encoding",
    q: "順序情報を持たないSelf-Attentionに対し、各トークンの位置に応じたベクトルを加算して語順を認識させる仕組みを（　）という。",
    choices: [
      "Batch Normalization",
      "Layer Normalization",
      "Positional Encoding",
      "Dilated Convolution"
    ],
    answer: 2,
    keyTerm: "Positional Encoding",
    explain: "Positional Encodingは、単語が文の何番目にあるかを示す位置番号のようなベクトルを足し込む仕組みです。語順を知らないSelf-Attentionに「言葉の並び順」を教える役割を果たします。"
  },
  {
    id: "d05-27",
    domain: "d05",
    termId: "t05-22",
    level: 1,
    topic: "Transformer",
    q: "RNNやCNNを使わずSelf-Attentionと位置符号だけで構成され、高い並列学習性能を実現したモデルは（　）である。",
    choices: [
      "Transformer",
      "Autoencoder",
      "MobileNet",
      "DenseNet"
    ],
    answer: 0,
    keyTerm: "Transformer",
    explain: "Transformerは、順番待ちが必要なRNNを使わず、Self-Attentionと位置符号（Positional Encoding）だけで文脈を処理するモデルです。文章全体を一気に並列計算でき、大規模言語モデルの基盤となりました。"
  },
  {
    id: "d05-28",
    domain: "d05",
    termId: "t05-23",
    level: 1,
    topic: "オートエンコーダ",
    q: "入力を一度低次元の表現に圧縮してから元の入力自身を復元するように学習する、教師なしモデルの名称はどれか。",
    choices: [
      "プーリング層",
      "ゼロパディング",
      "スキップ結合",
      "オートエンコーダ"
    ],
    answer: 3,
    keyTerm: "オートエンコーダ",
    explain: "オートエンコーダ（自己符号化器）は、入力データをいったん小さな特徴に圧縮し、そこから元の姿に戻す練習をする教師なしモデルです。正解ラベルなしでデータの大切な特徴だけを抜き出せます。"
  },
  {
    id: "d05-29",
    domain: "d05",
    termId: "t05-24",
    level: 1,
    topic: "変分オートエンコーダ（VAE）",
    q: "潜在変数を平均と分散を持つ確率分布として符号化し、新たなデータを滑らかに生成できるモデルを（　）という。",
    choices: [
      "双方向RNN",
      "変分オートエンコーダ（VAE）",
      "通常のオートエンコーダ",
      "Multi-Head Attention"
    ],
    answer: 1,
    keyTerm: "変分オートエンコーダ（VAE）",
    explain: "変分オートエンコーダ（VAE）は、圧縮先を1つの点ではなく「広がりのある確率分布」として学習する生成モデルです。分布から新しく値を引いてくることで、本物らしい新規データを作れます。"
  },
  {
    id: "d05-30",
    domain: "d05",
    termId: "t05-25",
    level: 1,
    topic: "データ拡張",
    q: "反転や切り抜きなどの変換を訓練データに加えて見かけのデータ数を増やし、過学習を防いで汎化性能を高める手法を（　）という。",
    choices: [
      "データ拡張",
      "受容野拡大",
      "重み共有",
      "時間展開"
    ],
    answer: 0,
    keyTerm: "データ拡張",
    explain: "データ拡張（データオーグメンテーション）は、手元の画像を反転させたり一部を切り抜いたりして学習用データのバリエーションを増やす手法です。未知のデータへの対応力（汎化性能）を高められます。"
  },
  {
    id: "d05-31",
    domain: "d05",
    termId: "t05-01",
    level: 2,
    topic: "畳み込み層と全結合層の比較",
    q: "画像認識において、全結合層と比べて畳み込み層を用いる利点として最も適切なものはどれか。",
    choices: [
      "入力画素を1次元に並べて独立の重みで繋ぎ表現力を高める",
      "局所結合と重み共有により空間構造を保ち少ない重みで学ぶ",
      "全画素の平均値のみを計算して重みパラメータ自体をなくす",
      "過去の時刻の隠れ状態を引き継いで画像の語順を記憶できる"
    ],
    answer: 1,
    keyTerm: "畳み込み層",
    explain: "全結合層は画像を1列に並べて全画素に別の重みをつけるため空間構造が失われパラメータが爆発します。畳み込み層は局所領域に同じフィルタを使い回すことで空間構造を保ち効率よく学べます。"
  },
  {
    id: "d05-32",
    domain: "d05",
    termId: "t05-02",
    level: 2,
    topic: "受容野と特徴マップの比較",
    q: "CNNにおける「受容野」と「特徴マップ」の区別に関する説明として、最も適切なものはどれか。",
    choices: [
      "特徴マップは入力の広さの概念で、受容野は出力の配列を指す",
      "受容野は外周を0で埋める幅で、特徴マップは移動の歩幅である",
      "特徴マップは固定の集計結果で、受容野は学習可能な重みである",
      "特徴マップは出力配列そのもので、受容野は1点が参照する入力範囲"
    ],
    answer: 3,
    keyTerm: "受容野",
    explain: "特徴マップは畳み込み層の計算結果として出てくる配列データの本体です。一方の受容野は、その出力の1画素が「元の入力画像のどれだけ広い範囲に影響を受けているか」という範囲の概念を指します。"
  },
  {
    id: "d05-33",
    domain: "d05",
    termId: "t05-03",
    level: 2,
    topic: "ゼロパディングの目的",
    q: "畳み込み層でゼロパディングを行う主な役割に関する説明として、最も適切なものはどれか。",
    choices: [
      "端の画素情報がすぐ消えるのを防ぎ出力サイズを維持する",
      "フィルタの歩幅を広げて出力サイズを意図的に縮小する",
      "学習中の勾配消失を直接防ぐためのバイパス路を構成する",
      "異なるチャネル同士を混ぜ合わせてチャネル数を圧縮する"
    ],
    answer: 0,
    keyTerm: "ゼロパディング",
    explain: "ゼロパディングをしないと画像の端にある画素はフィルタに当たる回数が少なくなり、出力サイズもどんどん縮みます。外周を0で補うことで端の情報を守り、出力サイズを保つことができます。"
  },
  {
    id: "d05-34",
    domain: "d05",
    termId: "t05-03",
    level: 2,
    topic: "ゼロパディングとストライドの比較",
    q: "畳み込み演算における「ゼロパディング」と「ストライド」の働きを比較した記述として、最も適切なものはどれか。",
    choices: [
      "どちらも値を増やすほど出力特徴マップのサイズが拡大される",
      "パディングは重みを増やし、ストライドはチャネル数を増やす",
      "パディングは縮小を防ぎ、ストライドを大きくすると出力を縮小する",
      "ストライドは端を0で埋め、パディングはフィルタを動かす歩幅"
    ],
    answer: 2,
    keyTerm: "ゼロパディング",
    explain: "ゼロパディングは周囲に0を補って出力サイズの縮小を防ぐ操作です。対してストライドはフィルタを何画素ずつ動かすかの歩幅であり、値を2などに大きくすると出力サイズを意図的に縮小できます。"
  },
  {
    id: "d05-35",
    domain: "d05",
    termId: "t05-04",
    level: 2,
    topic: "1×1畳み込みとGAPの比較",
    q: "「1×1畳み込み」と「Global Average Pooling」の違いに関する記述として、最も適切なものはどれか。",
    choices: [
      "1×1畳み込みは空間方向を平均化し、GAPは空間サイズを保つ",
      "1×1畳み込みは重みを持たず、GAPは学習可能なフィルタで圧縮",
      "どちらも空間サイズを1×1へ縮小し、チャネル数は維持される",
      "1×1畳み込みは空間を保ち、GAPは空間全体を1×1へ平均化"
    ],
    answer: 3,
    keyTerm: "1×1畳み込み",
    explain: "1×1畳み込みは縦横のサイズを変えずにチャネル方向だけを学習可能な重みで変換します。一方のGlobal Average Poolingは重みを持たず、各チャネルの縦横の空間全体を1×1の平均値に潰します。"
  },
  {
    id: "d05-36",
    domain: "d05",
    termId: "t05-05",
    level: 2,
    topic: "Depthwise Separable Convolutionの仕組み",
    q: "Depthwise Separable Convolutionが通常の畳み込み層より演算回数を大幅に削減できる理由として、最も適切なものはどれか。",
    choices: [
      "空間方向とチャネル方向の畳み込みを2段階に分離して行うため",
      "すべての畳み込みの重みを共有して空間解像度を1×1に潰すため",
      "重みパラメータを持たない固定の最大値・平均値計算に置き換えるため",
      "出力特徴マップの外周を0で埋めて端の畳み込み計算を省略するため"
    ],
    answer: 0,
    keyTerm: "Depthwise Separable Convolution",
    explain: "通常の畳み込みは空間方向とチャネル方向を1つの3次元フィルタで一括計算するため負荷が大きいです。これを空間方向の処理と1×1のチャネル方向の処理の2段階に分けることで計算量を激減させます。"
  },
  {
    id: "d05-37",
    domain: "d05",
    termId: "t05-06",
    level: 2,
    topic: "Dilated Convolutionの特徴",
    q: "Dilated Convolutionに関する記述として、最も不適切なものはどれか。",
    choices: [
      "フィルタの要素間に隙間を空けて入力を飛び飛びで参照する",
      "パラメータ数を増やさずに広い範囲の文脈を捉えることができる",
      "出力特徴マップの解像度を大きく拡大するための専用手法である",
      "入力の解像度を犠牲にせず受容野を広げたい場面で活用される"
    ],
    answer: 2,
    keyTerm: "Dilated Convolution",
    explain: "Dilated Convolutionはカーネル側に隙間を空けて広い文脈を捉える手法であり、通常は出力サイズを維持します。縮小された特徴マップの解像度を拡大（アップサンプリング）する役割は転置畳み込みです。"
  },
  {
    id: "d05-38",
    domain: "d05",
    termId: "t05-07",
    level: 2,
    topic: "転置畳み込みとDilated Convolutionの比較",
    q: "「転置畳み込み」と「Dilated Convolution」を比較した説明として、最も適切なものはどれか。",
    choices: [
      "どちらも出力サイズを縮小し、受容野だけを狭くする手法である",
      "転置畳み込みは出力を拡大し、Dilatedはカーネルに隙間を空ける",
      "転置畳み込みは重みがなく、Dilatedは空間方向を平均化する手法",
      "転置畳み込みは1×1圧縮を行い、Dilatedは特徴マップを拡大する"
    ],
    answer: 1,
    keyTerm: "転置畳み込み",
    explain: "転置畳み込みは入力特徴マップ側に隙間を作って畳み込み、出力解像度を大きくするアップサンプリング技術です。反対にDilated Convolutionはカーネル側に隙間を作って広い受容野を得ます。"
  },
  {
    id: "d05-39",
    domain: "d05",
    termId: "t05-08",
    level: 2,
    topic: "プーリング層とストライド付き畳み込み",
    q: "出力サイズを縮小する「プーリング層」と「ストライド付き畳み込み」を比較した説明として、最も適切なものはどれか。",
    choices: [
      "どちらも学習可能な重みパラメータを持ち勾配で更新される",
      "プーリング層が重みを学習し、ストライド付き畳み込みは固定計算",
      "プーリング層は解像度を拡大し、ストライド付き畳み込みは縮小する",
      "プーリング層は重みを持たず固定集計し、畳み込みは重みを学習する"
    ],
    answer: 3,
    keyTerm: "プーリング層",
    explain: "どちらも特徴マップのサイズを小さくできますが、ストライド付き畳み込みは学習によって重みパラメータを更新しながら縮小します。一方のプーリング層は重みを持たず、最大値や平均値などの固定演算を行います。"
  },
  {
    id: "d05-40",
    domain: "d05",
    termId: "t05-09",
    level: 2,
    topic: "GAPと通常のAverage Poolingの比較",
    q: "通常のAverage Poolingと比べたGlobal Average Poolingの動作として、最も適切なものはどれか。",
    choices: [
      "特徴マップの高さ×幅の領域全体を一気に1×1へ平均化する",
      "2×2などの狭い窓をスライドさせながら段階的に縮小する",
      "チャネル方向だけを線形結合して空間サイズは維持したまま残す",
      "最大値だけを選択して1×1のサイズへ置き換えることで高速化する"
    ],
    answer: 0,
    keyTerm: "Global Average Pooling",
    explain: "通常のAverage Poolingは2×2などの小さな窓を少しずつ動かして平均を取ります。これに対しGlobal Average Poolingは、各チャネルの面全体を一気に1つの平均値にまとめるため、全結合層の代わりになります。"
  },
  {
    id: "d05-41",
    domain: "d05",
    termId: "t05-10",
    level: 2,
    topic: "Batch Normalizationの運用と注意点",
    q: "Batch Normalizationの仕組みや推論時の振る舞いに関する記述として、最も適切なものはどれか。",
    choices: [
      "バッチサイズが1でも統計量が安定するためRNNで最も使われる",
      "1サンプル内の全特徴量だけで統計量を計算しバッチに頼らない",
      "バッチが小さいと不安定になり推論時は移動平均と移動分散を使う",
      "学習時と推論時で統計量の計算方法を切り替える必要が生じない"
    ],
    answer: 2,
    keyTerm: "Batch Normalization",
    explain: "Batch Normalizationはミニバッチ内の複数データ間で平均と分散を求めるため、バッチサイズが小さいと値がぶれて不安定になります。また推論時は、学習中に記録した移動平均・移動分散を使って正規化します。"
  },
  {
    id: "d05-42",
    domain: "d05",
    termId: "t05-11",
    level: 2,
    topic: "Layer Normalizationの特徴",
    q: "Batch Normalizationと比べたLayer Normalizationの特徴として、最も不適切なものはどれか。",
    choices: [
      "1つのサンプル内の全特徴量・全次元を使って正規化を行う",
      "推論時には学習中に蓄えた移動平均と移動分散を使う必要がある",
      "学習時と推論時で正規化の計算処理が同じまま変わらない",
      "バッチサイズが小さい場合でも出力の統計量が安定しやすい"
    ],
    answer: 1, // WAIT! Look at d05-42: choices[3] is the FALSE statement! Let's check answer index!
    keyTerm: "Layer Normalization",
    explain: "Layer Normalizationは各サンプル単体で平均と分散を計算するため、バッチサイズに依存せず学習時と推論時で同じ処理が使えます。推論時に移動平均・移動分散が必要になるのはBatch Normalizationの特徴です。"
  },
  {
    id: "d05-43",
    domain: "d05",
    termId: "t05-12",
    level: 2,
    topic: "スキップ結合が防ぐ課題",
    q: "ネットワークを非常に深くした際、スキップ結合を導入することで防ぐことができる2つの問題の組み合わせはどれか。",
    choices: [
      "パラメータ爆発と位置ずれ",
      "位置ずれと過学習の進行",
      "情報ボトルネックと語順欠落",
      "勾配消失と劣化問題"
    ],
    answer: 3,
    keyTerm: "スキップ結合",
    explain: "層を深くすると、誤差信号が入力側へ届かなくなる「勾配消失」や、訓練誤差すら下がらなくなる「劣化問題」が起きます。入力を出力へ直接足すスキップ結合により、この2つを防いで深い学習が可能になります。"
  },
  {
    id: "d05-44",
    domain: "d05",
    termId: "t05-12",
    level: 2,
    topic: "スキップ結合とDense接続の比較",
    q: "ResNetのスキップ結合とDenseNetのDense接続における、層の出力の統合方法の違いとして最も適切なものはどれか。",
    choices: [
      "ResNetは要素ごとに加算し、DenseNetはチャネル方向に連結する",
      "ResNetはチャネル方向に連結し、DenseNetは要素ごとに加算する",
      "ResNetは平均値で圧縮し、DenseNetは最大値を選択して出力する",
      "どちらも過去のすべての層の出力をチャネル方向に連結して渡す"
    ],
    answer: 0,
    keyTerm: "スキップ結合",
    explain: "ResNetのスキップ結合は入力と出力を要素ごとに足し算（Add）するため、チャネル数は変わりません。一方、DenseNetのDense接続は過去の層の出力をチャネル方向に積み重ねて連結（Concat）します。"
  },
  {
    id: "d05-45",
    domain: "d05",
    termId: "t05-13",
    level: 2,
    topic: "通常のRNNと双方向RNNの比較",
    q: "「通常のRNN」と「双方向RNN」の違いに関する説明として、最も適切なものはどれか。",
    choices: [
      "通常のRNNは系列全体を一気に並列処理し逐次予測には向かない",
      "双方向RNNは過去の隠れ状態を使わず現在の入力だけを参照する",
      "通常は過去から未来の一方向で、双方向は逆向きも併用し全体を捉える",
      "双方向RNNは空間方向の画像専用であり時系列データには使えない"
    ],
    answer: 2,
    keyTerm: "回帰結合層（RNN）",
    explain: "通常のRNNは先頭から順に入力を読むため、次の単語を予想するような逐次予測に向いています。双方向RNNは末尾から先頭へ逆向きに読む隠れ状態も併用するため、文全体の文脈を踏まえた理解が得意です。"
  },
  {
    id: "d05-46",
    domain: "d05",
    termId: "t05-14",
    level: 2,
    topic: "BPTTと通常の誤差逆伝播法",
    q: "通常の誤差逆伝播法と比べたBPTTの学習方法に関する説明として、最も適切なものはどれか。",
    choices: [
      "空間方向の各層ごとに独立した異なる重みを別々に更新する",
      "時間ステップごとに異なる重みを用意し個別に勾配を適用する",
      "誤差を逆向きに伝播せず順伝播のみを用いて重みを決定する",
      "時間展開した共有重みの勾配を全時刻分合算して更新する"
    ],
    answer: 3,
    keyTerm: "BPTT",
    explain: "通常の誤差逆伝播法は層ごとに別々の重みを更新しますが、RNNはどの時刻でも同じ重みを繰り返し使います。そのためBPTTでは、時間方向に展開した各時刻での勾配をすべて合算してその共通の重みを更新します。"
  },
  {
    id: "d05-47",
    domain: "d05",
    termId: "t05-15",
    level: 2,
    topic: "LSTMの長期記憶の仕組み",
    q: "LSTMが通常のRNNでは困難だった長い系列の依存関係を保持できる理由として、最も適切なものはどれか。",
    choices: [
      "時間方向に展開せず全時刻をSelf-Attentionで並列に繋ぐため",
      "記憶セル（CEC）と3つのゲートで情報の保持と取捨選択を制御するため",
      "出力特徴マップの空間サイズをプーリングで縮小して記憶するため",
      "入力データを確率分布に変換しKLダイバージェンスで制約するため"
    ],
    answer: 1,
    keyTerm: "LSTM",
    explain: "通常のRNNは時刻が進むたびに古い情報が上書きされて薄れてしまいます。LSTMは情報を長く運べる記憶セル（CEC）と、忘却・入力・出力の3ゲートを備えることで、必要な記憶を長期にわたって保てます。"
  },
  {
    id: "d05-48",
    domain: "d05",
    termId: "t05-16",
    level: 2,
    topic: "GRUとLSTMの比較",
    q: "GRUとLSTMの構造を比較した記述として、最も不適切なものはどれか。",
    choices: [
      "GRUはLSTMと同様の独立した記憶セルと出力ゲートを備えている",
      "GRUは更新ゲートとリセットゲートの2つのゲートで構成される",
      "GRUは過去の保持と新情報の取り込みを更新ゲート1つで同時に決める",
      "GRUはLSTMよりパラメータが少なく計算効率を高めやすい構造である"
    ],
    answer: 0,
    keyTerm: "GRU",
    explain: "GRUはLSTMの記憶セルをなくして隠れ状態にまとめ、ゲートも更新・リセットの2つだけに減らした軽量版です。独立した記憶セルや出力ゲートを持つのはLSTMの特徴であり、GRUには存在しません。"
  },
  {
    id: "d05-49",
    domain: "d05",
    termId: "t05-17",
    level: 2,
    topic: "初期Seq2Seqの課題",
    q: "初期のRNNベースSeq2Seqにおいて、長い文章を翻訳する際に精度が落ちやすかった主な原因として最も適切なものはどれか。",
    choices: [
      "出力と入力の長さが異なるタスクではモデル構造が組めないため",
      "Positional Encodingを加算すると元の単語の意味が消えるため",
      "入力全体を単一の固定長ベクトルに押し込み情報が欠落するため",
      "EncoderとDecoderのどちらにも隠れ状態が存在しないため"
    ],
    answer: 2,
    keyTerm: "Seq2Seq",
    explain: "初期のRNNベースSeq2Seqは、どんなに長い入力文もすべて決まった長さの1つのベクトル（文脈ベクトル）に詰め込んで渡していました。そのため文が長くなるほど情報が入りきらず、意味が抜け落ちやすくなります。"
  },
  {
    id: "d05-50",
    domain: "d05",
    termId: "t05-18",
    level: 2,
    topic: "Attention機構の効果",
    q: "Seq2SeqにAttention機構を組み込むことで改善される問題として、最も適切なものはどれか。",
    choices: [
      "画像の外周にある画素情報が畳み込みで消える問題",
      "長文翻訳で単一の固定長ベクトルに情報が詰まるボトルネック",
      "ミニバッチサイズが小さいときに正規化が不安定になる問題",
      "潜在空間の未学習領域から新規画像を滑らかに生成できない問題"
    ],
    answer: 1,
    keyTerm: "Attention機構",
    explain: "Attention機構は、Decoderが1語出力するたびに入力側のどの単語を重視するか動的に重み付けします。単一の固定長ベクトルに全情報を押し込むボトルネックを解消できるため、長文翻訳の精度が上がります。"
  },
  {
    id: "d05-51",
    domain: "d05",
    termId: "t05-18",
    level: 2,
    topic: "Attention機構とSelf-Attentionの比較",
    q: "従来のSeq2SeqのAttention機構とSelf-Attentionの違いとして、最も適切なものはどれか。",
    choices: [
      "従来のAttentionは語順を使い、Self-Attentionは常に位置符号を省く",
      "従来のAttentionは並列処理ができ、Self-Attentionは逐次処理に限る",
      "従来のAttentionは同一系列内で計算し、Self-Attentionは異なる系列間",
      "従来は異なる系列間を結び、Self-Attentionは同じ系列内同士を計算"
    ],
    answer: 3,
    keyTerm: "Attention機構",
    explain: "従来のSeq2SeqにおけるAttentionは、出力側（デコーダ）と入力側（エンコーダ）という別の系列同士を結びつけます。一方のSelf-Attentionは、同じ文章の中の単語同士の関連度を測る点が異なります。"
  },
  {
    id: "d05-52",
    domain: "d05",
    termId: "t05-19",
    level: 2,
    topic: "Self-AttentionとCross-Attention",
    q: "Self-AttentionとSource-Target Attention（Cross-Attention）におけるQ・K・Vの生成元の違いとして、最も適切なものはどれか。",
    choices: [
      "Self-AttentionはQのみエンコーダから、KとVはデコーダから取得する",
      "Cross-AttentionはQ・K・Vのすべてを同じ1つの系列から生成する",
      "Self-Attentionは同一系列、CrossはQがデコーダでK・Vがエンコーダ",
      "どちらもKとVは使わずQuery同士の内積だけで重みを決定する"
    ],
    answer: 2,
    keyTerm: "Self-Attention",
    explain: "Self-AttentionではQ・K・Vの3つをすべて同じ系列から作ります。これに対し、エンコーダとデコーダを繋ぐSource-Target Attentionでは、問い（Q）をデコーダから、索引と中身（K・V）をエンコーダから受け取ります。"
  },
  {
    id: "d05-53",
    domain: "d05",
    termId: "t05-20",
    level: 2,
    topic: "Multi-Head Attentionの構成",
    q: "Scaled Dot-Product AttentionとMulti-Head Attentionの関係に関する記述として、最も適切なものはどれか。",
    choices: [
      "前者が単一の注意スコア計算式で、後者はそれを複数並列に組む構造",
      "後者が単一の注意スコア計算式で、前者はそれを複数並列に組む構造",
      "どちらも1つのヘッドだけで計算し、文法と意味を順番に処理する",
      "後者はQ・K・Vを使わずにプーリングのみで関連度を算出する仕組み"
    ],
    answer: 0,
    keyTerm: "Multi-Head Attention",
    explain: "Scaled Dot-Product Attentionは1回分の注意スコアを計算する式そのものです。Multi-Head Attentionは、Q・K・Vを分割してその計算を複数並列に並べ、結果をまとめて射影する上位ブロック構造です。"
  },
  {
    id: "d05-54",
    domain: "d05",
    termId: "t05-21",
    level: 2,
    topic: "Positional Encodingと単語埋め込み",
    q: "Transformerにおける「単語埋め込み」と「Positional Encoding」の役割と入力方法として、最も適切なものはどれか。",
    choices: [
      "単語埋め込みは位置を表し、Positional Encodingは単語の意味を表す",
      "両者は単語の意味と位置をそれぞれ表し、足し合わせて入力とする",
      "Positional Encodingは学習後に推論時だけ補助的に差し引かれる",
      "単語埋め込みを使わない代わりにPositional Encodingだけで文を表す"
    ],
    answer: 1,
    keyTerm: "Positional Encoding",
    explain: "単語埋め込みはその単語自体の意味を表すベクトルであり、Positional Encodingは文の中で何番目にあるかを表すベクトルです。この2つを足し合わせて入力することで、意味と語順の両方を扱えます。"
  },
  {
    id: "d05-55",
    domain: "d05",
    termId: "t05-22",
    level: 2,
    topic: "TransformerとRNNベースSeq2Seqの比較",
    q: "RNNベースのSeq2Seqと比べたTransformerの学習時の大きな強みとして、最も適切なものはどれか。",
    choices: [
      "1語ずつ時刻順に計算する構造によりメモリ使用量を最小限に抑える",
      "プーリング層を多段に重ねることで画像の局所特徴を高速に抽出できる",
      "位置符号を省略して単語の出現順序を気にせず意味だけを比較できる",
      "学習時に系列全体を並列処理でき長距離の文脈も高精度に扱える"
    ],
    answer: 3,
    keyTerm: "Transformer",
    explain: "RNNベースのSeq2Seqは前の時刻が終わらないと次に進めないため並列化が困難でした。TransformerはSelf-Attentionにより学習時に文章全体を一度に並列処理でき、長い文脈の理解力も高いため大規模言語モデルの基盤となりました。"
  },
  {
    id: "d05-56",
    domain: "d05",
    termId: "t05-22",
    level: 2,
    topic: "Transformerの特徴",
    q: "Transformerの構造や特徴に関する記述として、最も不適切なものはどれか。",
    choices: [
      "Self-AttentionとPositional Encodingを核として構成されている",
      "高い並列学習性能を持ち、大規模言語モデルの基盤として使われる",
      "RNNの隠れ状態を用いて時刻順に1語ずつ処理する仕組みが必須となる",
      "文中の離れた位置にある単語間の関係性も直接捉えることができる"
    ],
    answer: 2,
    keyTerm: "Transformer",
    explain: "Transformerの最大の特徴は、RNNやCNNを使わずにSelf-Attentionと位置符号だけで構成されている点です。時刻順に1語ずつ隠れ状態を引き継ぐRNNの構造を持たないため、高い並列処理が可能になります。"
  },
  {
    id: "d05-57",
    domain: "d05",
    termId: "t05-23",
    level: 2,
    topic: "オートエンコーダの性質",
    q: "通常のオートエンコーダに関する記述として、最も不適切なものはどれか。",
    choices: [
      "入力データを潜在空間の確率分布として学習し新規生成が得意である",
      "入力を低次元へ圧縮してから元の入力自身を復元するように学習する",
      "正解ラベルを用意しない教師なし学習で有効な特徴表現を獲得できる",
      "入力を潜在空間の固定の1点に写像し再構成誤差を最小化して学習する"
    ],
    answer: 0,
    keyTerm: "オートエンコーダ",
    explain: "通常のオートエンコーダは入力を潜在空間上の決まった1点に写像し、元の入力とのズレ（再構成誤差）を減らして次元圧縮を行います。潜在変数を確率分布として扱い滑らかな新規生成を得意とするのはVAEです。"
  },
  {
    id: "d05-58",
    domain: "d05",
    termId: "t05-24",
    level: 2,
    topic: "VAEの損失関数",
    q: "変分オートエンコーダ（VAE）が学習時に最適化する損失関数に含まれる2つの項の組み合わせとして、最も適切なものはどれか。",
    choices: [
      "時間展開誤差と重み減衰の正則化項",
      "再構成誤差とKLダイバージェンス項",
      "交差エントロピーとL1正則化項",
      "位置符号誤差と注意スコアの正規化"
    ],
    answer: 1,
    keyTerm: "変分オートエンコーダ（VAE）",
    explain: "VAEは「元のデータをどれだけ正しく復元できたか（再構成誤差）」だけでなく、「潜在分布が標準正規分布から離れすぎていないか（KLダイバージェンス項）」も損失に含めて学習します。これにより穴のない綺麗な潜在空間が作れます。"
  },
  {
    id: "d05-59",
    domain: "d05",
    termId: "t05-24",
    level: 2,
    topic: "VAEとオートエンコーダの比較",
    q: "通常のオートエンコーダと比べた変分オートエンコーダ（VAE）の特徴として、最も適切なものはどれか。",
    choices: [
      "再構成誤差のみを最小化してデータの次元圧縮だけを目的とする",
      "潜在空間の固定の1点に写像するため未学習領域からの生成が難しい",
      "データ拡張の反転や切り抜きだけを用いて汎化性能を向上させる",
      "確率分布への符号化と再パラメータ化トリックにより新規生成できる"
    ],
    answer: 3,
    keyTerm: "変分オートエンコーダ（VAE）",
    explain: "通常のオートエンコーダは1点への写像なので学習していない隙間から新しいデータを作りにくいです。VAEは平均と分散の確率分布として符号化し、再パラメータ化トリックを使って学習することで自然なデータ生成を実現します。"
  },
  {
    id: "d05-60",
    domain: "d05",
    termId: "t05-25",
    level: 2,
    topic: "データ拡張と正則化の比較",
    q: "過学習を抑える「データ拡張」と「ドロップアウト等の正則化」のアプローチの違いとして、最も適切なものはどれか。",
    choices: [
      "データ拡張はネットワーク構造を制約し、正則化は画像を加工する",
      "データ拡張は損失関数に項を加え、正則化は画像枚数を水増しする",
      "データ拡張はデータやラベルを増やし、正則化は構造や損失を制約",
      "どちらもモデル内部の重みを直接書き換えて計算速度を向上させる"
    ],
    answer: 2,
    keyTerm: "データ拡張",
    explain: "ドロップアウトやL2正則化はネットワークの繋がり方や損失関数にルール（制約）を設けて過学習を防ぎます。これに対してデータ拡張は、反転・切り抜き・画像混合など入力データとラベル側のバリエーションを増やして汎化性能を高めます。"
  }
]);
